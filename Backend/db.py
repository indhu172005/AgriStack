
import mysql.connector
import os
from pathlib import Path


# Load database settings from .env
def load_database_env():

    env_path = Path(__file__).parent / ".env"

    if env_path.exists():
        for line in env_path.read_text(encoding="utf-8").splitlines():

            line = line.strip()

            if line and not line.startswith("#") and "=" in line:
                key, value = line.split("=", 1)
                os.environ[key.strip()] = value.strip().strip('"').strip("'")


load_database_env()


# Connect to MySQL
def get_db_connection():

    try:
        connection = mysql.connector.connect(
            host=os.getenv("DB_HOST", "localhost"),
            user=os.getenv("DB_USER", "root"),
            password=os.getenv("DB_PASSWORD", ""),
            database=os.getenv("DB_NAME", "agristack")
        )

        return connection

    except mysql.connector.Error as error:
        print("MySQL Connection Error:", error)
        return None


# Test database connection
if __name__ == "__main__":

    connection = get_db_connection()

    if connection:
        print("AgriStack MySQL Connected Successfully!")

        cursor = connection.cursor()
        cursor.execute("SHOW TABLES")

        print("Database Tables:")

        for table in cursor.fetchall():
            print(table[0])

        cursor.close()
        connection.close()

    else:
        print("Database Connection Failed!")
