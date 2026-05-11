const username = "bigul222";

async function loadGitHubData() {

    try {

        const userRes = await fetch(`https://api.github.com/users/${username}`);
        const user = await userRes.json();

        document.getElementById("repo-count").textContent = user.public_repos;
        document.getElementById("followers-count").textContent = user.followers;
        document.getElementById("contributions-count").textContent = "Active";


        const repoRes = await fetch(`https://api.github.com/users/${username}/repos`);
        const repos = await repoRes.json();

        const langCount = {};

        repos.forEach(repo => {

            if(repo.language){

                langCount[repo.language] =
                (langCount[repo.language] || 0) + 1;

            }

        });


        const ctx = document.getElementById("github-languages");

        new Chart(ctx, {

            type: "bar",

            data: {

                labels: Object.keys(langCount),

                datasets: [{

                    label: "Languages Used",

                    data: Object.values(langCount)

                }]

            }

        });


        loadRecentActivity(repos);

    }
    catch(e){

        console.log("GitHub error", e);

    }

}



function loadRecentActivity(repos){

    const container = document.getElementById("github-activity");

    container.innerHTML = "";

    repos.slice(0,5).forEach(repo => {

        const div = document.createElement("div");

        div.innerHTML = `
            <p>
                <strong>${repo.name}</strong><br>
                ${repo.language || "Code Project"}<br>
                Updated: ${new Date(repo.updated_at).toLocaleDateString()}
            </p>
        `;

        container.appendChild(div);

    });

}


loadGitHubData();