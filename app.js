const SCORE_FIELDS = [
    "Comfort",
    "Security",
    "Case & Battery",
    "Controls",
    "Connectivity",
    "Call Quality",
    "App & Extras",
    "Noise Cancelling",
    "Transparency",
    "Sound Quality"
];

let earbuds = [];

fetch("earbuds_scores.json")
    .then(r => r.json())
    .then(data => {
        earbuds = data;
        renderList(data);
    });

function renderList(items) {
    const list = document.getElementById("list");
    list.innerHTML = "";

    items.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <div class="card-left">
                <h3>${item.Earbuds}</h3>
                <div class="price">HK$ ${item["price.com"]}</div>
            </div>
            <div class="card-right">
                <div class="score">${item["Total Score"]}</div>
                <div class="label">score</div>
            </div>
            <div class="arrow">›</div>
        `;
        card.onclick = () => showDetail(item);
        list.appendChild(card);
    });
}

function showDetail(item) {
    document.getElementById("detail-title").textContent = item.Earbuds;
    document.getElementById("detail-price").textContent = "Price: HK$ " + item["price.com"];

    const container = document.getElementById("detail-scores");
    container.innerHTML = "";

    SCORE_FIELDS.forEach(field => {
        if (item[field] !== undefined) {
            const row = document.createElement("div");
            row.className = "score-row";
            row.innerHTML = `
                <span class="score-label">${field}</span>
                <span class="score-val">${item[field]}</span>
            `;
            container.appendChild(row);
        }
    });

    // Total
    const total = document.createElement("div");
    total.className = "total-row";
    total.innerHTML = `
        <span class="total-label">Total Score</span>
        <span class="total-val">${item["Total Score"]}</span>
    `;
    container.appendChild(total);

    // Weighted score
    if (item["weighted score"] !== undefined) {
        const weighted = document.createElement("div");
        weighted.className = "score-row";
        weighted.innerHTML = `
            <span class="score-label">Weighted Score</span>
            <span class="score-val">${item["weighted score"]}</span>
        `;
        container.appendChild(weighted);
    }

    document.getElementById("detail").style.display = "block";
}

function closeDetail() {
    document.getElementById("detail").style.display = "none";
}
