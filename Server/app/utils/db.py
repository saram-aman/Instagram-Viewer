import os
import psycopg2

class Database:
    def __init__(self):
        try:
            self.conn = psycopg2.connect(os.getenv('POSTGRES_URL'))
            self.cur = self.conn.cursor()
            print("Database connection established successfully!")
        except psycopg2.Error as e:
            print("Error connecting to the database:", e)

    def execute_query(self, query, values=None):
        if values:
            self.cur.execute(query, values)
        else:
            self.cur.execute(query)
        self.conn.commit()

    def fetch_query(self, query, values=None):
        if values:
            self.cur.execute(query, values)
        else:
            self.cur.execute(query)
        return self.cur.fetchall()

    def close_connection(self):
        self.cur.close()
        self.conn.close()
