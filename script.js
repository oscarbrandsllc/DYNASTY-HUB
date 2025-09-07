document.addEventListener('DOMContentLoaded', () => {
    console.log('Dynasty Hub loaded');

    // Page Navigation
    const pageLinks = document.querySelectorAll('a[data-screen-target]');
    const pages = {
        Home: document.getElementById('home-page'),
        DataHub: document.getElementById('datahub-page'),
        Rookies: document.getElementById('rookies-page'),
        Charts: document.getElementById('charts-page'),
        page2: document.getElementById('page2-page'),
        page3: document.getElementById('page3-page'),
        page5: document.getElementById('page5-page'),
    };

    pageLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetPageId = link.dataset.screenTarget;

            for (const pageId in pages) {
                if (pages[pageId]) {
                    pages[pageId].style.display = 'none';
                }
            }

            const targetPage = pages[targetPageId];
            if (targetPage) {
                targetPage.style.display = 'block';
            } else {
                console.log(`Page "${targetPageId}" not found or not implemented yet.`);
            }
        });
    });

    // Modal functionality
    const modals = {
        modalFrame2: document.getElementById('modalFrame2'),
        modalFrame3: document.getElementById('modalFrame3'),
        modalFrame4: document.getElementById('modalFrame4'),
        modalFrame5: document.getElementById('modalFrame5'),
        modalFrame6: document.getElementById('modalFrame6'),
    };

    const modalButtons = {
        'key-button-1': modals.modalFrame2,
        'key-button-2': modals.modalFrame3,
        'key-button-3': modals.modalFrame2,
        'key-button-4': modals.modalFrame2,
        'key-button-5': modals.modalFrame3,
        button18: modals.modalFrame4,
        button14: modals.modalFrame5,
        button16: modals.modalFrame6,
        button21: modals.modalFrame6,
        button27: modals.modalFrame3,
        button20: modals.modalFrame3,
        button28: modals.modalFrame3,
    };

    for (const buttonId in modalButtons) {
        const button = document.getElementById(buttonId);
        const modal = modalButtons[buttonId];
        if (button && modal) {
            button.onclick = () => {
                modal.style.display = 'block';
            };
        }
    }

    const closeButtons = document.querySelectorAll('.modal-close');
    closeButtons.forEach(button => {
        button.onclick = () => {
            button.closest('.modal').style.display = 'none';
        };
    });

    window.onclick = (event) => {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    };

    const setupHomeTabbedContainer = (containerId) => {
        const tabbedContainer = document.getElementById(containerId);
        if (tabbedContainer) {
            const tabButtons = tabbedContainer.querySelectorAll('.tab-button');
            const views = tabbedContainer.querySelectorAll('.view');
            let currentViewIndex = 0;

            const showView = (index) => {
                views.forEach((view, i) => {
                    view.style.display = i === index ? 'block' : 'none';
                });
                tabButtons.forEach((button, i) => {
                    button.classList.toggle('active', i === index);
                });
                currentViewIndex = index;
            };

            tabButtons.forEach((button, index) => {
                button.onclick = () => {
                    const viewId = button.dataset.view;
                    const viewIndex = Array.from(views).findIndex(v => v.id === viewId);
                    if(viewIndex !== -1) {
                        showView(viewIndex);
                    }
                };
            });

            const prevButton = tabbedContainer.querySelector('.prev-button');
            const nextButton = tabbedContainer.querySelector('.next-button');

            if(prevButton) {
                prevButton.onclick = () => {
                    const newIndex = (currentViewIndex - 1 + views.length) % views.length;
                    showView(newIndex);
                };
            }

            if(nextButton) {
                nextButton.onclick = () => {
                    const newIndex = (currentViewIndex + 1) % views.length;
                    showView(newIndex);
                };
            }
        }
    }

    setupHomeTabbedContainer('tabbedContainer10');
    setupHomeTabbedContainer('tabbedContainer13');
    setupHomeTabbedContainer('tabbedContainer12');
    setupHomeTabbedContainer('tabbedContainer14');


    const populateTable = (tableId, data, columns) => {
        const table = document.getElementById(tableId);
        if (!table) {
            return;
        }
        const tbody = table.querySelector('tbody');
        if (!tbody) {
            return;
        }
        tbody.innerHTML = '';
        data.forEach(rowData => {
            const row = document.createElement('tr');
            columns.forEach(column => {
                const cell = document.createElement('td');
                const dataKey = column.key || column;
                let cellData = rowData[dataKey];

                if (dataKey === 'IMP\n[rec]') {
                    cellData = rowData['IMP\n[rec]'];
                } else if (dataKey === 'IMP/OPP [rec]') {
                    cellData = rowData['IMP/OPP [rec]'];
                }

                cell.innerHTML = cellData !== undefined ? cellData : '';
                row.appendChild(cell);
            });
            tbody.appendChild(row);
        });
    };

    // Columns
    const table98Columns = ["RK","Player","posRK","TM","PPR","PPR/G","CSTY","CLNG","G","OPP","YDS(t)","TD(t)","1D(t)","LNG","BP","IMP(t)","IMP%","RecYDS","RecTD","REC","TGT","YPT","YPR","YAC/REC","Rec1D","YPRR","1DRR","CAR","RuYDS","YPC","RuTD","Ru1D","ELU","MTF/A","YCO/A"];
    const wrDataHubColumns = ["Player","POS","TM","PPR","PPR/G","PPR/OPP","G","OPP","YDS(t)","TD(t)","IMP(t)","IMP%","TGT","REC","RecYDS","RecTD","Rec1D","YPRR","1DRR","REC%","DRP","IMP\n[rec]","IMP/OPP [rec]","YPT","YPR","YAC","YAC/REC","RR","RecLNG","RecBP","CAR","RuYDS","RuTD","Ru1D"];
    const allRookiesCols = ["RK","PLAYER","POS","TM","OVR GRADE","truADP","Rook ADP","RD","PK#","NCAA","AGE","HT","WT","ATHL","CL","FL","PRD GRADE","EFF GRADE","RR GRD","ELU GRADE","FILM GRADE","G","SOS","YDS(t)","TD(t)","1D(t)","YpG(t)","OPP(t)","IMP","IMP/ OPP","DMTR","CAR","ruYDS","YPC","ruTD","ru1D","MTF/ A","YACO/A","ELU","TGT","REC","recYDS","recTD","rec1D","YPRR","YPR","YAC/R","Tier"];
    const rbRookiesCols = ["RK","PLAYER","POS","TM","PK#","RD","NCAA","AGE","HT","WT","ATHL","PRD GRADE","EFF GRADE","ELU GRADE","FILM GRADE","OVR GRADE","G","YDS(t)","TD(t)","YpG(t)","OPP(t)","IMP","IMP/ OPP","DMTR","CAR","ruYDS","YPC","ruTD","ru1D","YCO","YACO/A","MTF","MTF/ A","ELU","REC","recYDS","TGT","recTD","SOS","CL","FL","truADP","Rook ADP","Tier"];
    const wrRookiesCols = ["RK","PLAYER","POS","TM","OVR GRADE","truADP","Rook ADP","RD","PK#","NCAA","AGE","HT","WT","ATHL","CL","FL","PRD GRADE","EFF GRADE","RR GRD","FILM GRADE","G","SOS","YDS(t)","TD(t)","YpG(t)","OPP(t)","IMP","IMP/ OPP","DMTR","CAR","ruYDS","ruTD","TGT","REC","recYDS","recTD","rec1D","YPRR","YPR","YAC/R","Tier","1DRR"];
    const teRookiesCols = ["RK","PLAYER","POS","TM","OVR GRADE","truADP","Rook ADP","RD","PK#","NCAA","AGE","HT","WT","ATHL","CL","FL","PRD GRADE","EFF GRADE","RR GRD","FILM GRADE","G","SOS","YDS(t)","TD(t)","YpG(t)","OPP(t)","IMP","IMP/ OPP","DMTR","CAR","ruYDS","ruTD","TGT","REC","recYDS","recTD","rec1D","YPRR","YPR","YAC/R","Tier","1DRR"];
    const qbRookiesCols = ["Rk","Player","POS","TM","Pk","Rd","Ncaa","Age","Ht","Wt","Athl","40","Prd grade","EFF GRD","Elu grade","Film grade","Ovr grade","G","YDS(t)","Yp g t","Opp t","TD(t)","1D(t)"];

    // Populate Tables
    populateTable('table98', table98Data, table98Columns);
    populateTable('table-rb-page2', table90Data, rbRookiesCols);
    populateTable('table-wr-page2', table97Data, wrDataHubColumns);
    populateTable('table-te-page2', table91Data, teRookiesCols);

    populateTable('table93', table98Data, table98Columns);
    populateTable('table-rb-datahub', table90Data, rbRookiesCols);
    populateTable('table94', table97Data, wrDataHubColumns);
    populateTable('table-te-datahub', table91Data, teRookiesCols);

    populateTable('table84', table84Data, allRookiesCols);
    populateTable('table72', table95Data, qbRookiesCols);
    populateTable('table90', table90Data, rbRookiesCols);
    populateTable('table92', table92Data, wrRookiesCols);
    populateTable('table91', table91Data, teRookiesCols);

    const chartData = {
        'plotlyJsonChart60': {"data":[{"type":"scatterpolar","r":[100,100,100,100,100,100,100,100],"theta":[347.14,38.57,90,141.43,192.86,244.29,295.71,347.14],"mode":"lines","fill":"toself","opacity":1,"fillcolor":"#2c334f62","line":{"color":"#525a7739","width":1},"hoverinfo":"skip","showlegend":false},{"type":"scatterpolar","r":[80,80,80,80,80,80,80,80],"theta":[347.14,38.57,90,141.43,192.86,244.29,295.71,347.14],"mode":"lines","fill":"toself","opacity":1,"fillcolor":"#2D345153","line":{"color":"#525a7729","width":0.9},"hoverinfo":"skip","showlegend":false},{"type":"scatterpolar","r":[60,60,60,60,60,60,60,60],"theta":[347.14,38.57,90,141.43,192.86,244.29,295.71,347.14],"mode":"lines","fill":"toself","opacity":1,"fillcolor":"#2F365250","line":{"color":"#525a7729","width":0.9},"hoverinfo":"skip","showlegend":false},{"type":"scatterpolar","r":[40,40,40,40,40,40,40,40],"theta":[347.14,38.57,90,141.43,192.86,244.29,295.71,347.14],"mode":"lines","fill":"toself","opacity":1,"fillcolor":"#30375455","line":{"color":"#525a7729","width":0.9},"hoverinfo":"skip","showlegend":false},{"type":"scatterpolar","r":[20,20,20,20,20,20,20,20],"theta":[347.14,38.57,90,141.43,192.86,244.29,295.71,347.14],"mode":"lines","fill":"toself","opacity":1,"fillcolor":"#31385565","line":{"color":"#525a7735","width":0.9},"hoverinfo":"skip","showlegend":false},{"type":"scatterpolar","r":[94,93,98,87,98,87,98,94],"theta":[347.14,38.57,90,141.43,192.86,244.29,295.71,347.14],"mode":"lines+markers","name":"ASHTON JEANTY","line":{"color":"#6700ff","width":2},"marker":{"color":["#6300ff","#6300ff","#6300ff","#6300ff","#6300ff","#6300ff","#6300ff","#00000000"],"size":[5,5,5,5,5,5,5,5]},"fill":"toself","fillcolor":"#5300FF55","hoverinfo":"skip"},{"type":"scatterpolar","r":[84,83,88,77,88,77,88],"theta":[347.14,38.57,90,141.43,192.86,244.29,295.71],"mode":"text","text":["<span style=\"color:#00ffaf;\">94th%</span>","<span style=\"color:#00ffaf;\">93rd%</span>","<span style=\"color:#00ffaf;\">98th%</span>","<span style=\"color:#bcd2ff;\">87th%</span>","<span style=\"color:#00ffaf;\">98th%</span>","<span style=\"color:#bcd2ff;\">87th%</span>","<span style=\"color:#00ffaf;\">98th%</span>"],"textposition":"middle center","textfont":{"size":9,"family":"Bruno Ace"},"hoverinfo":"skip","showlegend":false}],"layout":{"polar":{"bgcolor":"#141a32","radialaxis":{"range":[0,100],"showgrid":false,"ticks":"","showticklabels":false,"showline":false,"linewidth":0,"linecolor":"rgba(0,0,0,0)"},"angularaxis":{"showgrid":false,"showline":false,"tickmode":"array","tickvals":[347.14,38.57,90,141.43,192.86,244.29,295.71],"ticktext":["YPC","DMTR","ELU","YDS/OPP","IMP","recYDS","YACO/A"],"tickfont":{"color":"white","size":10.5,"family":"Orbitron"},"direction":"counterclockwise","rotation":-0.55,"layer":"above traces"}},"paper_bgcolor":"#141a32","showlegend":false,"annotations":[{"xref":"paper","yref":"paper","x":0.5,"y":1.15,"text":"ASHTON JEANTY","showarrow":false,"font":{"color":"#6300ff","size":21,"family":"orbitron"},"xanchor":"center","yanchor":"bottom"}],"margin":{"l":45,"r":45,"t":70,"b":30},"hovermode":false,"dragmode":false}},
        'plotlyJsonChart61': {"data":[{"x":["PRD","EFF","ELU","ATH"],"y":[95,94,98,89],"type":"scatter","mode":"lines+text","textposition":"top center","textfont":{"color":"white","family":"Quicksand","size":8.5},"line":{"color":"#5700ff","shape":"spline"},"cliponaxis":false,"fill":"tozeroy","fillcolor":"rgba(87,0,255,0.2)","hoverinfo":"skip"}],"layout":{"plot_bgcolor":"#141A32","paper_bgcolor":"#141A32","xaxis":{"automargin":true,"tickmode":"array","tickvals":["PRD","EFF","ELU","ATH"],"ticktext":["PRD","EFF","ELU","ATH"],"tickfont":{"color":"white","family":"Syncopate","size":10},"fixedrange":true},"yaxis":{"range":[70,103],"showticklabels":false,"fixedrange":true},"margin":{"l":2,"r":2,"t":1,"b":15},"autosize":true,"hovermode":false}},
        'plotlyJsonChart62':{"data":[{"x":["PRD","EFF","RRG","ATH"],"y":[97,90,89,87],"type":"scatter","mode":"lines+text","textposition":"top center","textfont":{"color":"white","family":"Quicksand","size":8.5},"line":{"color":"#5700ff","shape":"spline"},"cliponaxis":false,"fill":"tozeroy","fillcolor":"rgba(87,0,255,0.2)"}],"layout":{"plot_bgcolor":"#141A32","paper_bgcolor":"#141A32","xaxis":{"automargin":true,"tickmode":"array","tickvals":["PRD","EFF","RRG","ATH"],"ticktext":["PRD","EFF","RRG","ATH"],"tickfont":{"color":"white","family":"Syncopate","size":10}},"yaxis":{"range":[70,103],"showticklabels":false},"margin":{"l":2,"r":2,"t":1,"b":15},"autosize":true,"hovermode":false}},
        'plotlyJsonChart63': {"data":[{"x":["PRD","EFF","RRG","ATH"],"y":[97,90,89,87],"type":"scatter","mode":"lines+text","textposition":"top center","textfont":{"color":"white","family":"Quicksand","size":8.5},"line":{"color":"#5700ff","shape":"spline"},"cliponaxis":false,"fill":"tozeroy","fillcolor":"rgba(87,0,255,0.2)"}],"layout":{"plot_bgcolor":"#141A32","paper_bgcolor":"#141A32","xaxis":{"automargin":true,"tickmode":"array","tickvals":["PRD","EFF","RRG","ATH"],"ticktext":["PRD","EFF","RRG","ATH"],"tickfont":{"color":"white","family":"Syncopate","size":10}},"yaxis":{"range":[70,103],"showticklabels":false},"margin":{"l":2,"r":2,"t":1,"b":15},"autosize":true,"hovermode":false}}
    };

    for (const chartId in chartData) {
        const chart = document.getElementById(chartId);
        if (chart) {
            Plotly.newPlot(chartId, chartData[chartId].data, chartData[chartId].layout);
        }
    }
});

function openTab(evt, tabName, containerId) {
    let i, tabcontent, tablinks;
    const container = document.getElementById(containerId);
    if (!container) return;
    tabcontent = container.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }
    tablinks = container.getElementsByClassName("tab-button");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }
    const tabToShow = document.getElementById(tabName);
    if(tabToShow) {
        tabToShow.style.display = "block";
    }
    evt.currentTarget.className += " active";
}
