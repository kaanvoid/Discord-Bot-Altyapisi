@echo off
echo 🔹 Bot setup başlatılıyor...

:: Node.js kontrol
node -v >nul 2>&1
IF %ERRORLEVEL% NEQ 0 (
    echo Node.js yüklü değil. Lutfen Node.js yukleyin: https://nodejs.org
    pause
    exit /b
)

:: Proje klasöründe package.json kontrolü
IF NOT EXIST package.json (
    echo package.json bulunamadi! Lutfen bot dosyalarini klasore koyun.
    pause
    exit /b
)

:: Gerekli paketleri kur
echo 🔹 Paketler yukleniyor...
npm install discord.js better-sqlite3 dotenv

:: .env dosyasını kontrol et, yoksa oluştur
IF NOT EXIST .env (
    echo 🔹 .env dosyasi olusturuluyor...
    echo TOKEN=BOT_TOKEN_HERE> .env
    echo OWNER_ID=SAHİP_ID>> .env
    echo ROLE_ADMIN_ROLE=ROL_ID>> .env
    echo MUTE_ROLE=MUTE_ROL_ID>> .env
    echo MUTE_ADMIN_ROLE=MUTE_YETKI_ROL_ID>> .env
    echo CEKILIS_ADMIN_ROLE=CEKILIS_YETKI_ROL_ID>> .env
)

echo 🔹 Setup tamamlandi!
pause