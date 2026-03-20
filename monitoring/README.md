# 📊 Monitoring Stack - Cara Clone

Complete monitoring solution with Prometheus, Grafana, and Alertmanager.

## 🚀 Quick Start

### 1. Start Monitoring Stack

```bash
# Start monitoring services
docker-compose -f monitoring/docker-compose.monitoring.yml up -d

# Check status
docker-compose -f monitoring/docker-compose.monitoring.yml ps
```

### 2. Access Dashboards

- **Grafana**: http://localhost:3000
  - Username: `admin`
  - Password: `admin` (change in `.env.vps`)

- **Prometheus**: http://localhost:9090
- **Alertmanager**: http://localhost:9093
- **cAdvisor**: http://localhost:8081

## 📈 What's Monitored

### System Metrics (Node Exporter)
- CPU usage
- Memory usage
- Disk space
- Network I/O
- System load

### Container Metrics (cAdvisor)
- Container CPU usage
- Container memory usage
- Container network I/O
- Container filesystem usage

### Database Metrics (MySQL Exporter)
- Connection count
- Query performance
- Slow queries
- Database size
- Replication status

### Application Metrics
- HTTP response times
- Request rates
- Error rates
- Uptime

## 🔔 Alerts

Alerts are configured in `alerts.yml`:

### Critical Alerts
- Instance down (5 minutes)
- MySQL down (2 minutes)
- Critical disk space (<5%)
- Container down (5 minutes)

### Warning Alerts
- High CPU usage (>80% for 10 minutes)
- High memory usage (>85% for 10 minutes)
- Low disk space (<15%)
- High MySQL connections (>80%)
- Slow queries detected

## ⚙️ Configuration

### Email Alerts

Edit `alertmanager.yml`:

```yaml
global:
  smtp_smarthost: 'smtp.gmail.com:587'
  smtp_from: 'alerts@yourdomain.com'
  smtp_auth_username: 'your-email@gmail.com'
  smtp_auth_password: 'your-app-password'
```

### Grafana Password

Set in `.env.vps`:

```bash
GRAFANA_PASSWORD=your-secure-password
```

## 📊 Grafana Dashboards

### Import Pre-built Dashboards

1. Login to Grafana
2. Go to Dashboards → Import
3. Use these dashboard IDs:
   - **Node Exporter Full**: 1860
   - **Docker Container**: 193
   - **MySQL Overview**: 7362
   - **Nginx**: 12708

### Custom Dashboard

Create custom dashboard for Cara Clone metrics:
- Active users
- Upload statistics
- API response times
- Error rates

## 🔧 Maintenance

### View Logs

```bash
# All services
docker-compose -f monitoring/docker-compose.monitoring.yml logs -f

# Specific service
docker-compose -f monitoring/docker-compose.monitoring.yml logs -f prometheus
```

### Restart Services

```bash
docker-compose -f monitoring/docker-compose.monitoring.yml restart
```

### Stop Monitoring

```bash
docker-compose -f monitoring/docker-compose.monitoring.yml down
```

### Backup Monitoring Data

```bash
# Backup Prometheus data
docker run --rm -v cara-prometheus-data:/data -v $(pwd):/backup alpine tar czf /backup/prometheus-backup.tar.gz /data

# Backup Grafana data
docker run --rm -v cara-grafana-data:/data -v $(pwd):/backup alpine tar czf /backup/grafana-backup.tar.gz /data
```

## 📝 Useful Queries

### Prometheus Queries

```promql
# CPU usage
100 - (avg by(instance) (irate(node_cpu_seconds_total{mode="idle"}[5m])) * 100)

# Memory usage
(node_memory_MemTotal_bytes - node_memory_MemAvailable_bytes) / node_memory_MemTotal_bytes * 100

# Disk usage
(node_filesystem_size_bytes - node_filesystem_avail_bytes) / node_filesystem_size_bytes * 100

# Container memory
container_memory_usage_bytes{name=~"cara-.*"}

# MySQL connections
mysql_global_status_threads_connected
```

## 🔐 Security

### Production Recommendations

1. **Change default passwords**
2. **Use reverse proxy** for external access
3. **Enable authentication** on all services
4. **Use HTTPS** for Grafana
5. **Restrict network access** to monitoring ports

### Nginx Reverse Proxy

```nginx
# Grafana
location /grafana/ {
    proxy_pass http://localhost:3000/;
    proxy_set_header Host $host;
}

# Prometheus (admin only)
location /prometheus/ {
    auth_basic "Restricted";
    auth_basic_user_file /etc/nginx/.htpasswd;
    proxy_pass http://localhost:9090/;
}
```

## 🐛 Troubleshooting

### Prometheus not scraping

```bash
# Check targets
curl http://localhost:9090/api/v1/targets

# Check configuration
docker-compose -f monitoring/docker-compose.monitoring.yml exec prometheus promtool check config /etc/prometheus/prometheus.yml
```

### Grafana not showing data

1. Check Prometheus data source in Grafana
2. Verify Prometheus is scraping metrics
3. Check time range in dashboard

### Alerts not sending

```bash
# Check Alertmanager status
curl http://localhost:9093/api/v1/status

# Test email configuration
docker-compose -f monitoring/docker-compose.monitoring.yml exec alertmanager amtool check-config /etc/alertmanager/alertmanager.yml
```

## 📚 Resources

- [Prometheus Documentation](https://prometheus.io/docs/)
- [Grafana Documentation](https://grafana.com/docs/)
- [Node Exporter](https://github.com/prometheus/node_exporter)
- [cAdvisor](https://github.com/google/cadvisor)
- [MySQL Exporter](https://github.com/prometheus/mysqld_exporter)
