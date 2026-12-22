
import mysql.connector
import os
from pathlib import Path


# Load local .env for development
def load_database_env():
    env_path = Path(__file__).parent / ".env"

    if env_path.exists():
        for line in env_path.read_text(encoding="utf-8").splitlines():
            line = line.strip()

            if line and not line.startswith("#") and "=" in line:
                key, value = line.split("=", 1)

                os.environ.setdefault(
                    key.strip(),
                    value.strip().strip('"').strip("'")
                )


load_database_env()


# MySQL connection
def get_db_connection():
    try:
        connection = mysql.connector.connect(
            host=os.environ["DB_HOST"],
            user=os.environ["DB_USER"],
            password=os.environ["DB_PASSWORD"],
            database=os.environ["DB_NAME"],
            port=int(os.getenv("DB_PORT", "3306")),
            connection_timeout=15
        )

        return connection

    except (mysql.connector.Error, KeyError, ValueError) as error:
        print("MySQL Connection Error:", error)
        return None


# Test database connection
if __name__ == "__main__":
    connection = get_db_connection()

    if connection:
        print("AgriStack MySQL Connected Successfully!")

        try:
            cursor = connection.cursor()
            cursor.execute("SHOW TABLES")

            for table in cursor.fetchall():
                print(table[0])

            cursor.close()

        finally:
            connection.close()

    else:
        print("Database Connection Failed!")
