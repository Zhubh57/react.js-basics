document.getElementById("btn").addEventListener("click",
    function(){
        const ip = document.getElementById("ip").value;
        document.getElementById("para").innerText = ip;
    }
);