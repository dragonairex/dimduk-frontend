(function() {
    const searchInput = document.getElementById("charInput");
    const searchBtn = document.getElementById("searchBtn");
    let isNewSearch = true;
    searchBtn.addEventListener("click", search);
    searchInput.addEventListener("keyup", function (event) {
        if (event.key === "Enter") {if (isNewSearch) search();}
    });
    searchInput.addEventListener("input", function (event) {
        isNewSearch = true;
    });

    async function search() {
        isNewSearch = false;
        const ch = document.getElementById("charInput").value.trim();
        const resultDiv = document.getElementById("result");

        resultDiv.innerHTML = "";

        if (!ch) {
            return;
        }

        const res = await fetch(`/api/search?q=${encodeURIComponent(ch)}`);

        if (res.status !== 200) {
            if (res.status === 400) {
                resultDiv.textContent = "打錯字";
            } else {
                resultDiv.textContent = "個嘢壞咗";
            }
            return;
        }

        const data = await res.json();
        if (!data.result) {
            resultDiv.textContent = "唔係香港增補字符集/大五碼/倚天漢字";
            return;
        }

        if (data.result.pc.length === 0) {
            resultDiv.textContent = "冇讀音";
            return;
        }

        const table = document.createElement("table");
        for (const row of data.result.pc) {
            const tr = document.createElement("tr");
            if (row.p) {
                const td = document.createElement("td");
                for (const cell of row.p) {
                    const span = document.createElement("span");
                    span.textContent = cell;
                    td.appendChild(span);
                }
                tr.appendChild(td);
            }
            if (row.c) {
                const cell = row.c;
                const td = document.createElement("td");
                for (const cell of row.c) {
                    const span = document.createElement("span");
                    span.textContent = cell;
                    td.appendChild(span);
                }
                tr.appendChild(td);
            }
            table.appendChild(tr);
        }
        resultDiv.appendChild(table);
    }
}())