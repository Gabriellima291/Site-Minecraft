document.addEventListener('DOMContentLoaded', () => {
    const serverIp = 'armamc.com';
    const serverPortBedrock = 19132; // Default Bedrock port

    const statusIndicator = document.getElementById('status-indicator');
    const serverStatus = document.getElementById('server-status');
    const serverIpElement = document.getElementById('server-ip');
    
    serverIpElement.textContent = serverIp;

    async function checkServerStatus() {
        try {
            const response = await fetch(`https://api.mcsrvstat.us/3/${serverIp}`);
            const data = await response.json();

            if (data.online) {
                statusIndicator.classList.remove('offline');
                statusIndicator.classList.add('online');
                const players = data.players.online;
                const maxPlayers = data.players.max;
                serverStatus.innerHTML = `<strong>Online</strong> - ${players}/${maxPlayers} jogadores`;
            } else {
                statusIndicator.classList.remove('online');
                statusIndicator.classList.add('offline');
                serverStatus.textContent = 'Servidor Offline';
            }
        } catch (error) {
            console.error('Erro ao buscar status do servidor:', error);
            statusIndicator.classList.remove('online');
            statusIndicator.classList.add('offline');
            serverStatus.textContent = 'Não foi possível verificar o status';
        }
    }

    // Modal logic for instructions
    const infoModal = document.getElementById('infoModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const infoCloseBtn = infoModal.querySelector('.close-btn');
    const cards = document.querySelectorAll('.java-card, .bedrock-card');

    const instructions = {
        java: {
            title: 'Como conectar via Java Edition',
            body: `
                <p>1. Abra o seu Minecraft: Java Edition.</p>
                <p>2. Clique em "Multijogador", depois em "Adicionar Servidor".</p>
                <p>3. No campo "Endereço do Servidor", insira nosso IP: <code>${serverIp}</code></p>
                <p>4. Clique em "Concluído" e entre no servidor!</p>
            `
        },
        bedrock: {
            title: 'Como conectar via Bedrock Edition',
            body: `
                <p>1. Abra seu Minecraft: Bedrock Edition (em celular, console ou Windows 10/11).</p>
                <p>2. Vá para a aba "Servidores" e clique em "Adicionar Servidor".</p>
                <p>3. Preencha os campos da seguinte forma:</p>
                <ul>
                    <li><strong>Nome do Servidor:</strong> CrosbyGold (ou o que preferir)</li>
                    <li><strong>Endereço do Servidor:</strong> <code>${serverIp}</code></li>
                    <li><strong>Porta:</strong> <code>${serverPortBedrock}</code></li>
                </ul>
                <p>4. Clique em "Salvar" e entre para jogar!</p>
            `
        }
    };

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const edition = card.dataset.edition;
            if (instructions[edition]) {
                modalTitle.innerHTML = instructions[edition].title;
                modalBody.innerHTML = instructions[edition].body;
                infoModal.style.display = 'block';
            }
        });
    });

    infoCloseBtn.addEventListener('click', () => {
        infoModal.style.display = 'none';
    });
    
    // Server List Modal Logic
    const serverListModal = document.getElementById('serverListModal');
    const serverListBtn = document.getElementById('server-list-btn');
    const serverListCloseBtn = serverListModal.querySelector('.close-btn');
    const serverListBody = document.getElementById('serverListBody');

    function generateServerList() {
        const servers = [];
        for (let i = 1; i <= 50; i++) {
            servers.push({
                name: `CrosbyGold #${i}`,
                java_ip: `cg${i}.aramamc.com`,
                bedrock_ip: `cg${i}.aramamc.com`,
                bedrock_port: 19132 + i - 1
            });
        }

        let tableHTML = `
            <table class="server-list-table">
                <thead>
                    <tr>
                        <th>Servidor</th>
                        <th>Endereço Java</th>
                        <th>Endereço Bedrock</th>
                    </tr>
                </thead>
                <tbody>
        `;

        servers.forEach(server => {
            tableHTML += `
                <tr>
                    <td>${server.name}</td>
                    <td>
                        <div class="ip-container">
                            <code>${server.java_ip}</code>
                            <button class="copy-ip-btn" data-ip="${server.java_ip}"><i class="fa-solid fa-copy"></i></button>
                        </div>
                    </td>
                     <td>
                        <div class="ip-container">
                           <code>${server.bedrock_ip}:${server.bedrock_port}</code>
                           <button class="copy-ip-btn" data-ip="${server.bedrock_ip}" data-port="${server.bedrock_port}"><i class="fa-solid fa-copy"></i></button>
                        </div>
                    </td>
                </tr>
            `;
        });

        tableHTML += `</tbody></table>`;
        serverListBody.innerHTML = tableHTML;
    }


    serverListBtn.addEventListener('click', (e) => {
        e.preventDefault();
        generateServerList();
        serverListModal.style.display = 'block';
    });

    serverListCloseBtn.addEventListener('click', () => {
        serverListModal.style.display = 'none';
    });

    // Close modals on outside click
    window.addEventListener('click', (event) => {
        if (event.target == infoModal) {
            infoModal.style.display = 'none';
        }
        if (event.target == serverListModal) {
            serverListModal.style.display = 'none';
        }
    });
    
    // Delegated event listener for all copy buttons in the server list
    serverListBody.addEventListener('click', function(e) {
        const button = e.target.closest('.copy-ip-btn');
        if (button) {
            const ip = button.dataset.ip;
            const port = button.dataset.port;
            const textToCopy = port ? `${ip}:${port}` : ip;
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalIcon = button.innerHTML;
                button.innerHTML = '<i class="fa-solid fa-check"></i>';
                setTimeout(() => {
                    button.innerHTML = originalIcon;
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy: ', err);
            });
        }
    });

    // Initial check and periodic update
    checkServerStatus();
    setInterval(checkServerStatus, 60000); // Update every 60 seconds
});

function copyIP() {
    // This function is no longer used by the main page but might be useful.
    // Kept here to avoid breaking anything if it's referenced elsewhere unexpectedly.
    console.log("copyIP function called but is deprecated.");
}