const url = new URL('https://example.com/items?page=2');
console.log("Protocol: ",url.protocol)
console.log("Hostname: ",url.hostname)
console.log("Pathname: ",url.pathname)
console.log(url.searchParams.get('page'));