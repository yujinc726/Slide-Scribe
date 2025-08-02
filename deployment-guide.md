# Slide-Scribe EC2 배포 가이드

## 사전 준비사항
- EC2 Ubuntu 인스턴스 (t3.medium 이상 권장)
- 도메인 (선택사항)
- GitHub 저장소 또는 코드 파일

## 1. EC2 인스턴스 접속
```bash
ssh -i "your-key.pem" ubuntu@your-ec2-public-ip
```

## 2. 서버 환경 설정

### 시스템 업데이트
```bash
sudo apt update && sudo apt upgrade -y
```

### Node.js 20.x 설치
```bash
# NodeSource repository 추가
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -

# Node.js 설치
sudo apt install -y nodejs

# 버전 확인
node --version  # v20.x.x
npm --version   # 10.x.x
```

### 필수 패키지 설치
```bash
# Git, Nginx, build tools
sudo apt install -y git nginx build-essential

# PM2 (프로세스 관리자)
sudo npm install -g pm2

# pnpm 설치 (프로젝트에서 사용)
sudo npm install -g pnpm
```

## 3. 애플리케이션 설정

### 애플리케이션 디렉토리 생성
```bash
# 앱 디렉토리 생성
sudo mkdir -p /var/www/slide-scribe
sudo chown -R ubuntu:ubuntu /var/www/slide-scribe
cd /var/www/slide-scribe
```

### Git으로 코드 클론 (방법 1)
```bash
git clone https://github.com/your-username/slide-scribe.git .
```

### 또는 파일 직접 업로드 (방법 2)
로컬에서:
```bash
# 프로젝트 압축
tar -czf slide-scribe.tar.gz --exclude=node_modules --exclude=.next .

# EC2로 전송
scp -i "your-key.pem" slide-scribe.tar.gz ubuntu@your-ec2-public-ip:~
```

EC2에서:
```bash
# 압축 해제
cd /var/www/slide-scribe
tar -xzf ~/slide-scribe.tar.gz
```

### 의존성 설치 및 빌드
```bash
cd /var/www/slide-scribe

# 의존성 설치
pnpm install

# 프로덕션 빌드
pnpm build
```

## 4. 환경 변수 설정

### .env.local 파일 생성
```bash
nano .env.local
```

다음 내용 추가:
```env
# 기본 설정
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://your-domain.com

# 데이터베이스 (추후 필요시)
# DATABASE_URL=your-database-url

# AI API 키 (추후 필요시)
# OPENAI_API_KEY=your-openai-key
# WHISPER_API_KEY=your-whisper-key
```

## 5. PM2로 앱 실행

### PM2 설정 파일 생성
```bash
nano ecosystem.config.js
```

```javascript
module.exports = {
  apps: [{
    name: 'slide-scribe',
    script: 'node_modules/.bin/next',
    args: 'start',
    cwd: '/var/www/slide-scribe',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: '/var/log/pm2/slide-scribe-error.log',
    out_file: '/var/log/pm2/slide-scribe-out.log',
    log_file: '/var/log/pm2/slide-scribe-combined.log',
    time: true
  }]
};
```

### PM2로 앱 시작
```bash
# 로그 디렉토리 생성
sudo mkdir -p /var/log/pm2
sudo chown -R ubuntu:ubuntu /var/log/pm2

# PM2로 앱 시작
pm2 start ecosystem.config.js

# PM2 시작 시 자동 실행 설정
pm2 startup systemd
# 출력된 명령어 실행
pm2 save
```

## 6. Nginx 리버스 프록시 설정

### Nginx 설정 파일 생성
```bash
sudo nano /etc/nginx/sites-available/slide-scribe
```

```nginx
server {
    listen 80;
    server_name your-domain.com;  # 도메인이 없으면 EC2 퍼블릭 IP 사용

    # 클라이언트 최대 업로드 크기 (PDF 업로드용)
    client_max_body_size 100M;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # 타임아웃 설정
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # 정적 파일 캐싱
    location /_next/static {
        proxy_pass http://localhost:3000;
        proxy_cache_valid 60m;
        add_header Cache-Control "public, immutable";
    }
}
```

### Nginx 설정 활성화
```bash
# 심볼릭 링크 생성
sudo ln -s /etc/nginx/sites-available/slide-scribe /etc/nginx/sites-enabled/

# 기본 사이트 비활성화
sudo rm /etc/nginx/sites-enabled/default

# Nginx 설정 테스트
sudo nginx -t

# Nginx 재시작
sudo systemctl restart nginx
```

## 7. SSL 인증서 설정 (도메인이 있는 경우)

### Let's Encrypt Certbot 설치
```bash
sudo apt install -y certbot python3-certbot-nginx
```

### SSL 인증서 발급
```bash
sudo certbot --nginx -d your-domain.com
```

## 8. 방화벽 설정

```bash
# UFW 방화벽 활성화
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS
sudo ufw --force enable
```

## 9. 모니터링 및 유지보수

### PM2 모니터링
```bash
# 앱 상태 확인
pm2 status

# 로그 확인
pm2 logs slide-scribe

# 앱 재시작
pm2 restart slide-scribe

# 메모리/CPU 모니터링
pm2 monit
```

### 시스템 리소스 확인
```bash
# 디스크 사용량
df -h

# 메모리 사용량
free -m

# CPU 사용률
top
```

### 자동 백업 설정 (선택사항)
```bash
# 백업 스크립트 생성
nano /home/ubuntu/backup.sh
```

```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/home/ubuntu/backups"
mkdir -p $BACKUP_DIR

# 앱 데이터 백업
tar -czf $BACKUP_DIR/slide-scribe-$DATE.tar.gz /var/www/slide-scribe

# 오래된 백업 삭제 (7일 이상)
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete
```

```bash
# 실행 권한 부여
chmod +x /home/ubuntu/backup.sh

# Cron 작업 추가 (매일 새벽 3시 백업)
crontab -e
# 추가: 0 3 * * * /home/ubuntu/backup.sh
```

## 10. 성능 최적화

### Node.js 메모리 설정
```bash
# PM2 설정에서 메모리 증가
# ecosystem.config.js의 max_memory_restart 값 조정
```

### Nginx 압축 활성화
```bash
sudo nano /etc/nginx/nginx.conf
```

http 블록에 추가:
```nginx
gzip on;
gzip_vary on;
gzip_min_length 10240;
gzip_proxied expired no-cache no-store private auth;
gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml;
gzip_disable "MSIE [1-6]\.";
```

## 문제 해결

### 502 Bad Gateway 에러
```bash
# PM2 앱 상태 확인
pm2 status
pm2 logs slide-scribe

# 포트 사용 확인
sudo netstat -tlnp | grep 3000
```

### 메모리 부족
```bash
# Swap 파일 생성 (t3.micro 등 작은 인스턴스용)
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

## 업데이트 절차

```bash
cd /var/www/slide-scribe
git pull origin main  # 또는 새 파일 업로드
pnpm install
pnpm build
pm2 restart slide-scribe
```

## 보안 권장사항

1. SSH 키 기반 인증만 사용
2. 정기적인 시스템 업데이트
3. 불필요한 포트 차단
4. 로그 모니터링
5. 정기적인 백업

---

배포가 완료되면 `http://your-ec2-public-ip` 또는 설정한 도메인으로 접속할 수 있습니다. 