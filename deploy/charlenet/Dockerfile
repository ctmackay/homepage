FROM python:3.12-alpine
WORKDIR /app
RUN printf 'from http.server import BaseHTTPRequestHandler, HTTPServer\nclass H(BaseHTTPRequestHandler):\n def do_POST(self):\n  self.send_response(501); self.end_headers(); self.wfile.write(b"Charlenet model not deployed")\nHTTPServer(("0.0.0.0", 8080), H).serve_forever()\n' > server.py
EXPOSE 8080
CMD ["python", "server.py"]
