#!/usr/bin/env python3
"""
Priyanshi Portfolio — Multi-Threaded Local Preview Server
Binds cleanly with address reuse to prevent port-in-use errors.
"""

import http.server
import socketserver
import os
import sys

DIRECTORY = os.path.dirname(os.path.abspath(__file__))
DEFAULT_PORT = 8080

class PortfolioHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        # Enable CORS and caching headers for local testing
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        super().end_headers()

def run_server():
    ports_to_try = [DEFAULT_PORT, 8000, 5500, 4000, 3333]
    if len(sys.argv) > 1:
        try:
            ports_to_try.insert(0, int(sys.argv[1]))
        except ValueError:
            pass

    for port in ports_to_try:
        try:
            socketserver.TCPServer.allow_reuse_address = True
            with socketserver.ThreadingTCPServer(("", port), PortfolioHandler) as httpd:
                print(f"=====================================================")
                print(f"  Priyanshi Portfolio Server Active")
                print(f"  URL: http://localhost:{port}")
                print(f"  Directory: {DIRECTORY}")
                print(f"=====================================================")
                sys.stdout.flush()
                httpd.serve_forever()
                break
        except OSError as e:
            if e.errno == 48:  # Address already in use
                continue
            else:
                print(f"Error starting on port {port}: {e}")
                sys.exit(1)

if __name__ == '__main__':
    run_server()
