
import os
import mysql.connector
from pathlib import Path


# =========================================
# LOAD LOCAL ENVIRONMENT VARIABLES
# =========================================

def load_database_env():

    env_path = Path(__file__).parent / ".env"

    if env_path.exists():

        for line in env_path.read_text(
            encoding="utf-8"
        ).splitlines():

            line = line.strip()

            if (
                line
                and not line.startswith("#")
                and "=" in line
            ):

                key, value = line.split("=", 1)

                os.environ.setdefault(
                    key.strip(),
                    value.strip().strip('"').strip("'")
                )


load_database_env()


# =========================================
# MYSQL / TIDB DATABASE CONNECTION
# =========================================

def get_db_connection():

    try:

        required_variables = [
            "DB_HOST",
            "DB_USER",
            "DB_PASSWORD",
            "DB_NAME"
        ]

        missing_variables = [
            variable
            for variable in required_variables
            if not os.getenv(variable)
        ]

        if missing_variables:

            print(
                "Missing database environment variables:",
                ", ".join(missing_variables)
            )

            return None

        # Database configuration
        db_host = os.getenv("DB_HOST")
        db_user = os.getenv("DB_USER")
        db_password = os.getenv("DB_PASSWORD")
        db_name = os.getenv("DB_NAME")
        db_port = int(os.getenv("DB_PORT", "4000"))

        # CA certificate path
        ca_certificate = (
            Path(__file__).parent / "tidb-ca.pem"
        )

        if not ca_certificate.exists():

            print("TiDB CA certificate not found:", ca_certificate)

            return None

        # Safe configuration logs
        print("========== DATABASE CONFIGURATION ==========")
        print("Database Host:", db_host)
        print("Database User:", db_user)
        print("Database Name:", db_name)
        print("Database Port:", db_port)
        print("============================================")

        # Secure TiDB connection
        connection = mysql.connector.connect(

            host=db_host,
            user=db_user,
            password=db_password,
            database=db_name,
            port=db_port,

            ssl_ca=str(ca_certificate),
            ssl_verify_cert=True,
            ssl_verify_identity=True,

            connection_timeout=20,
            autocommit=False

        )

        print("AgriStack TiDB Connected Successfully!")

        return connection

    except mysql.connector.Error as error:

        print("Database Connection Error:", error)

        return None

    except ValueError as error:

        print("Database Configuration Error:", error)

        return None

    except Exception as error:

        print("Unexpected Database Error:", error)

        return None


# =========================================
# TEST DATABASE CONNECTION
# =========================================

if __name__ == "__main__":

    connection = get_db_connection()

    if connection:

        print("Database Connection Successful!")

        try:

            cursor = connection.cursor()

            cursor.execute("SELECT DATABASE()")

            current_database = cursor.fetchone()

            print("Connected Database:", current_database[0])

            cursor.execute("SHOW TABLES")

            tables = cursor.fetchall()

            print("\nAvailable Tables:")

            for table in tables:

                print(table[0])

            cursor.close()

        finally:

            connection.close()

    else:

        print("Database Connection Failed!")
