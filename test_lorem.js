const http = require('https');

http.get('https://loremflickr.com/320/240/clinic?lock=1', (res) => {
    console.log("LoremFlickr status:", res.statusCode);
    console.log("LoremFlickr headers:", res.headers.location);
});
