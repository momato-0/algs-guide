# 確認用のサーバー（http://localhost:8765/）。algs-guide-server.bat か、Claude の launch.json から立てる
# キャッシュさせない（no-store）ので、直したらすぐ反映される
import http.server, os

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))

class NoStore(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

http.server.ThreadingHTTPServer(("127.0.0.1", 8765), NoStore).serve_forever()
