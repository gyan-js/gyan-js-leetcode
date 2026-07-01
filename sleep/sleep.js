async function sleep(millis) {
    return new Promise(resl => setTimeout(resl, millis))
}

console.log(sleep(1000).then(() => console.log('done')))