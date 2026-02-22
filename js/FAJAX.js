class FAJAX {
    constructor() {
        this.status;
        this.readyState = 0;
        this.responseText;
        this.onreadystatechange;
    }

    open(type, url, async) {
        this.readyState = 1;
        if (this.onreadystatechange) this.onreadystatechange();
        this.type = type;
        this.url = url;
        this.async = async;
    }

    send(details = null) {
        this.details = details;
        network(this.type, this.url, this.async, this.details, (nResponse) => {
            console.log('send' + nResponse);
            const parsedResponse = JSON.parse(nResponse);
            this.status = parsedResponse.status;
            this.responseText = parsedResponse.responseText;
            this.readyState = 4;
            this.onreadystatechange();
        });
    }
}