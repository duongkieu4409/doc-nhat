#!/bin/bash
# Cài chương trình chạy nền trên Mac cho tab Quét: mỗi 30 giây lấy link mới, tải video bằng mạng nhà,
# đẩy lên GitHub để chép lời và dịch. Tự chạy lại mỗi khi bật máy. Nhật ký: ~/Library/Logs/doc-nhat-may.log
# Gỡ: launchctl bootout gui/$(id -u)/com.docnhat.may-nha && rm ~/Library/LaunchAgents/com.docnhat.may-nha.plist
set -e
D="$HOME/Library/Application Support/doc-nhat-may"
P="$HOME/Library/LaunchAgents/com.docnhat.may-nha.plist"
PY="$(command -v python3)"
mkdir -p "$D" "$HOME/Library/LaunchAgents"
cp "$(dirname "$0")/may-nha.py" "$D/may-nha.py"
cat > "$P" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>com.docnhat.may-nha</string>
  <key>ProgramArguments</key><array><string>$PY</string><string>$D/may-nha.py</string></array>
  <key>RunAtLoad</key><true/>
  <key>KeepAlive</key><true/>
  <key>ThrottleInterval</key><integer>60</integer>
  <key>StandardOutPath</key><string>$HOME/Library/Logs/doc-nhat-may.log</string>
  <key>StandardErrorPath</key><string>$HOME/Library/Logs/doc-nhat-may.log</string>
</dict></plist>
EOF
launchctl bootout "gui/$(id -u)/com.docnhat.may-nha" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$P"
sleep 3
tail -2 "$HOME/Library/Logs/doc-nhat-may.log" 2>/dev/null || true
echo "Đã cài. Chương trình đang chạy nền."
