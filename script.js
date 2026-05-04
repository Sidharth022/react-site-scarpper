
document.querySelector(".fetch-btn").addEventListener("click", async () => {

    try {
        const res = await fetch(fliply.ajax_url, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({
                action: "fetch_property_server",
                id: "150629528"
            })
        });

        const data = await res.json();

        console.log("Response:", data);

    } catch (err) {
        console.error("Error:", err);
    }

});
