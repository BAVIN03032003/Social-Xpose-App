from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_mysqldb import MySQL

app = Flask(__name__)
CORS(app)

# MySQL Config
app.config["MYSQL_HOST"] = "localhost"
app.config["MYSQL_USER"] = "root"
app.config["MYSQL_PASSWORD"] = "root@123"
app.config["MYSQL_DB"] = "MyApp"
app.config["MYSQL_CURSORCLASS"] = "DictCursor"

# ✅ Initialize MySQL
mysql = MySQL(app)

@app.route('/api/contact', methods=['POST'])
def contact_form():
    data = request.json
    name = data.get("name")
    email = data.get("email")
    message = data.get("message")

    # ✅ Use the initialized mysql object
    cur = mysql.connection.cursor()
    cur.execute("INSERT INTO contact (name, email, message) VALUES (%s, %s, %s)", (name, email, message))
    mysql.connection.commit()
    cur.close()

    print("Contact Form Submitted:", name, email, message)
    return jsonify({"success": True, "message": "Message received!"})

if __name__ == '__main__':
    app.run(debug=True)
