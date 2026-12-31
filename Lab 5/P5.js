const url = new URL('https://example.com');
console.log("Protocol: ",url.protocol)
console.log("Hostname: ",url.hostname)
console.log("Pathname: ",url.pathname)

url.searchParams.append('Name','Pushti')
url.searchParams.append('Age','19')
console.log(url.href)