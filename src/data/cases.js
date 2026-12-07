
const caseOne = {
    id: 1,
    title: "Case One: The Rare Moonflower Bulb",
    subtitle: "A glowing Moonflower Bulb vanished from the Sunbeam Botanical Conservatory at 9pm",
    culpritId: 2,
    winText: "Case Closed! Duchess claimed she went home at 7pm, but the Head Botanist's keycard unlocked the dome at 8.55pm!",
    winImage: "images/case1-win.png",
    suspects: [
                { id: 1, name: "Barnaby", role: "Night Gardener", image: "images/barnaby.png"},
                { id: 2, name: "Duchess", role: "Head Botanist", image: "images/duchess.png"},
                { id: 3, name: "Mittens", role: "Tea Room Host", image: "images/mittens.png"}
            ],
    alibis: [
                { id: 1, suspectId: 3, statement: "Mittens: Served chamomile tea at the counter until closing"},
                { id: 2, suspectId: 2, statement: "Duchess: Locked up and went home at 7:00 PM"},
                { id: 3, suspectId: 1, statement: "Barnaby: Watered ferns in the West Greenhouse all evening"}              
        ],
    clues: [
                { id: 1, text: "Camera footage confirms the Night Gardener stayed in the West Greenhouse"},
                { id: 2, text: "Lock log: Head Botanist's keycard opened the dome at 8:55 PM"},               
                { id: 3, text: "Tea counter register logged orders every 5 minutes until 9:15 PM"}
    ]
};


const caseTwo = {
    id: 2,
    title: "Case Two: The Midnight Bakery Heist",
    subtitle: "The secret recipe book for cinnamon rolls disappeared from Whisker's Plant Cafe",
    culpritId: 4,
    winText: "Case Closed! The monocle cloth of the professor was found in the kitchen",
    winImage: "images/case2-win.png",
    suspects: [
                { id: 4, name: "Professor Paw", role: "Food Critic", image: "images/professor.png"},
                { id: 5, name: "Pip", role: "Bike Courier", image: "images/pip.png"},
                { id: 6, name: "Cleo", role: "Barista", image: "images/cleo.png"}
            ],
    alibis: [
                { id: 4, suspectId: 6, statement: "Cleo: Stayed behind the espresso machine until closing"},
                { id: 5, suspectId: 4, statement: "Professor: Never left my corner table all evening"},
                { id: 6, suspectId: 5, statement: "Pip: Was out delivering chai lattes across town"}
               
        ],
    clues: [
                { id: 4, text: "Espresso machine logs show drinks pulled every 4 minutes"},
                { id: 5, text: "A velvet monocle cloth was found beside the empty kitchen recipe"},
                { id: 6, text: "GPS tracker confirms the delivery bike was across town at 9:00 PM"}
                
    ]
};


const caseThree = {
    id: 3,
    title: "Case Three: The Lighthouse Signal Mystery",
    subtitle: "The harbor lantern went dark for ten minutes at midnight",
    culpritId: 7,
    winText: "Case Closed! Captain Claw's muddy boots were found near the lantern",
    winImage: "images/case3-win.png",
    suspects: [
                { id: 7, name: "Captain Claw", role: "Harbor Master", image: "images/captain.png"},
                { id: 8, name: "Luna", role: "Radio Operator", image: "images/luna.png"},
                { id: 9, name: "Oliver", role: "Mechanic", image: "images/oliver.png"}
            ],
    alibis: [
                { id: 7, suspectId: 9, statement: "Oliver: Repaired the foghorn generator in the basement"},
                { id: 8, suspectId: 8, statement: "Luna: Monitored harbor radio waves all night at the tower"},
                { id: 9, suspectId: 7, statement: "Captain: Slept aboard my docked boat at Pier 1"}
                             
        ],
    clues: [
                { id: 7, text: "Basement security sensor tracked the mechanic's keycard until 12:15 AM"},
                { id: 8, text: "Radio logs confirm continuous weather broadcasts from 11:30 PM to 12:30 AM"},
                { id: 9, text: "Muddy harbor-master boots were spotted on the lantern stairs at midnight"}
                
                
    ]
};

export const cases = [caseOne, caseTwo, caseThree];