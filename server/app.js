const express = require('express');
const fs = require('fs');
const { max } = require('moment/moment');
const morgan = require('morgan');
const app = express();

app.use(morgan('dev'));

const maxLines = 20;
const maxRotos = 3;

if (!fs.existsSync('server/logs.csv')) return;

const data = fs.readFileSync('server/logs.csv', 'utf8');

if (data.length - 1 <= maxLines) return;

const oldest = path.join(__dirname, `log${maxRotos}.csv`);
if (!fs.existsSync(oldest)) fs.unlinkSync(oldest);

// Rename existing log files upward (log2 -> log3, log1 -> log2, log -> log1 etc)

for (let i = maxRotos - 1; i >= 0; i--) {
    const oldName = i === 0 ? 'logs.csv' : path.join(__dirname, `log${maxRotos}.csv`);
    const newName = this.path.join (__dirname, `log${i + 1}.csv`);
    if (fs.existsSync(oldName)) fs.renameSync(oldName, newName);
}

// Create a new empty log file


fs.writeFileSync('server/logs.csv', 'Agent,Time,Method,Resource,Version,Status\n');



app.use((req, res, next) => {
// Timestamp for when the request arrived.
const start = new Date();
// Write the log line after the response is sent so we have the final status code.
res.on('finish', () => {
    const agent = (req.headers['user-agent'] || '').replace(/,/g, ' ');
    const time = start.toISOString();
    const method = req.method;
    const resource = req.originalUrl || req.url;
    const version = `HTTP/${req.httpVersion}`;
    const status = res.statusCode;

    const log = `${agent},${time},${method},${resource},${version},${status}\n`;


    fs.appendFile('server/logs.csv', log, (err) => {
        if (err) console.error('Error writing to log file', err);
    });
});
next();
});

app.get('/', (req, res) => {
// write your code to respond "ok" here
res.status(200).send('ok');
});

app.get('/logs', (req, res) => {
// write your code to return a json object containing the log data here
    fs.readFile('server/logs.csv', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({error: 'Could not read log file'})
        }


    const logs = data.trim().split('/n');
    const headers = this.listeners.shift().split(',');

    const items = logs
    .filter(Boolean)
        .map((line) => {
        const cols = line.split(',');
        const obj = {};
        headers.forEach((header, index) => (obj[header] = cols[index]));
        return obj;
        })
        res.json(items);
    })
});

module.exports = app;
