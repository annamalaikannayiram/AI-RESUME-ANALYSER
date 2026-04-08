document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("stats-form");
    const builderView = document.getElementById("character-builder-view");
    const loadingView = document.getElementById("loading-view");
    const gameWorldView = document.getElementById("game-world-view");

    const questTitle = document.getElementById("quest-title");
    const questOverview = document.getElementById("quest-overview");
    const levelsContainer = document.getElementById("levels-container");
    const btnRestart = document.getElementById("btn-restart");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        // 1. Gather stats
        const stats = {
            skills: document.getElementById("skills").value,
            levels: document.getElementById("levels").value,
            goal: document.getElementById("goal").value,
            time: document.getElementById("time").value
        };

        // 2. Transition to Loading
        builderView.classList.add("hidden");
        loadingView.classList.remove("hidden");

        // 3. Fetch Data from API 
        try {
            // Attempt to call the FastAPI backend
            const response = await fetch("http://localhost:8000/api/generate-quest", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(stats)
            });

            if (!response.ok) throw new Error("API not running");
            
            const data = await response.json();
            renderGameWorld(data.data);

        } catch (error) {
            console.warn("Backend API not detected. Falling back to local Game AI simulation...");
            
            // Fallback Simulation if the Python backend isn't running
            setTimeout(() => {
                const simulatedData = {
                    title: "The AI Ascendancy",
                    overview: `Welcome to the grid. Your journey to become a ${stats.goal} begins now. You have ${stats.time} to conquer the simulation.`,
                    levels: [
                        {
                            name: "Level 1: The Core Protocol",
                            difficulty: "Beginner",
                            mentor: "Bill Gates (Logic & Systems)",
                            missions: [
                                `Master the fundamentals of ${stats.skills || '--'}.`,
                                "Build your first CLI script without any frameworks."
                            ],
                            xp: 800,
                            badge: "🛡️ The Logic Weaver"
                        },
                        {
                            name: "Level 2: The Network Awakening",
                            difficulty: "Intermediate",
                            mentor: "Sundar Pichai (Web & Data)",
                            missions: [
                                "Connect your logic to the global network using APIs.",
                                "Render dynamic data to a user interface."
                            ],
                            xp: 2200,
                            badge: "🧩 Data Bender"
                        },
                        {
                            name: "Final Boss: Sentience",
                            difficulty: "Advanced",
                            mentor: "Elon Musk (Innovation)",
                            missions: [
                                `Build a full-stack ${stats.goal} engine from scratch.`,
                                "Deploy it to the cloud to achieve true global state."
                            ],
                            xp: 9999,
                            badge: "🚀 The Grand Architect"
                        }
                    ]
                };
                renderGameWorld(simulatedData);
            }, 3000); // 3 second dramatic pause
        }
    });

    btnRestart.addEventListener("click", () => {
        gameWorldView.classList.add("hidden");
        builderView.classList.remove("hidden");
        form.reset();
        levelsContainer.innerHTML = '';
    });

    function renderGameWorld(questData) {
        // Update header
        questTitle.innerText = questData.title;
        questOverview.innerText = questData.overview;
        
        // Clear previous levels
        levelsContainer.innerHTML = '';

        // Inject level cards
        questData.levels.forEach(level => {
            const card = document.createElement("div");
            card.className = "card glass-panel level-card";
            
            const missionsHtml = level.missions.map(m => `<li>${m}</li>`).join('');

            card.innerHTML = `
                <div class="mentor-badge">Mentored by: ${level.mentor}</div>
                <h3>${level.name} <br><small style="color: var(--text-muted); font-size:1rem;">[${level.difficulty}]</small></h3>
                <ul class="mission-list">
                    ${missionsHtml}
                </ul>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span class="xp-reward">+ ${level.xp} XP</span>
                    <span title="Badge Unlock">${level.badge}</span>
                </div>
            `;
            levelsContainer.appendChild(card);
        });

        // Transition views
        loadingView.classList.add("hidden");
        gameWorldView.classList.remove("hidden");
    }
});
