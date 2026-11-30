from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse

class RequestHandler(BaseHTTPRequestHandler):

    def do_GET(self):

        path = urlparse(self.path).path

        print("Requested URL:", self.path)
        print("Extracted Path:", path)

        # Home page
        if path == "/":
            self.send_response(200)
            self.send_header("Content-Type", "text/plain")
            self.end_headers()
            self.wfile.write(b"Welcome to Job Portal Application")

        # Registration HTML
        elif path == "/register":

            with open("frontend/register.html", "rb") as file:
                html_content = file.read()

            self.send_response(200)
            self.send_header("Content-Type", "text/html")
            self.end_headers()
            self.wfile.write(html_content)

        # Registration CSS
        elif path == "/register.css":

            with open("frontend/register.css", "rb") as file:
                css_content = file.read()

            self.send_response(200)
            self.send_header("Content-Type", "text/css")
            self.end_headers()
            self.wfile.write(css_content)

        # Registration JavaScript
        elif path == "/register.js":

            with open("frontend/register.js", "rb") as file:
                js_content = file.read()

            self.send_response(200)
            self.send_header("Content-Type", "text/javascript")
            self.end_headers()
            self.wfile.write(js_content)

        # Invalid route
        else:
            self.send_response(404)
            self.send_header("Content-Type", "text/plain")
            self.end_headers()
            self.wfile.write(b"Page Not Found")


# Start the server
server = HTTPServer(("127.0.0.1", 8000), RequestHandler)
print("Server running at http://127.0.0.1:8000")
server.serve_forever()