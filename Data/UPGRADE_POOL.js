/*
Created by: Liv Daplyn
Last updated: 07/10/2026
This code defines the Upgrade Pool
This array contains all possible upgrades that can be improved within the game,
inspired by biological adaptations of plants to become more efficient.
This class allows for the player to have the choice of a variety of upgrades
with varying positive effects that cost their resources, which allows the player
to personalise their game by choosing different upgrades.
*/

const UPGRADE_POOL = [
    new Upgrade(
        100, 
        100,
        "stomatal_density", 
        "Stomatal Density", 
        "Increases the number of stomata on the underside of the leaf surface, allowing more CO2 to diffuse in and more water vapour to diffuse out.", 
        "Shoots", 
        40, 
        60, 
        1.5, 
        (plant) => { 
            plant.glucoseRate *= 1.5;
            plant.transpirationRate *= 1.2; 
        }, 
        100, 
        1
    ),
    new Upgrade(
        100, 
        200,
        "chloroplast_density", 
        "Chloroplast Density", 
        "Increases the concentration of chloroplasts in mesophyll cells, increasing the rate of photosynthesis.", 
        "Shoots", 
        50, 
        50, 
        1.7, 
        (plant) => { 
            plant.glucoseRate *= 1.5;
        }, 
        100, 
        2
    ),
    new Upgrade(
        100, 
        300,
        "leaf_surface_area", 
        "Leaf Surface Area", 
        "Broadens the leaf surface area, which increases the area available to absorb sunlight during photosynthesis.", 
        "Shoots", 
        50, 
        50, 
        1.7, 
        (plant) => { 
            plant.glucoseRate *= 1.5;
            plant.light *= 1.5;
        }, 
        100, 
        5
    ),
    new Upgrade(
        100, 
        400,
        "palisade_mesophyll_density", 
        "Palisade Mesophyll Density", 
        "Thickens the palisade layer beneath the leaf surface, packing in more chloroplasts per unit area for more efficient light capture.",
        "Shoots", 
        40, 
        60, 
        1.7, 
        (plant) => { 
            plant.glucoseRate *= 1.5;
            plant.light *= 1.5;
        }, 
        100, 
        3
    ),
    new Upgrade(
        100, 
        500,
        "cuticle_thickness", 
        "Cuticle Thickness", 
        "Thickens the waxy cuticle layer on the leaf surface, which reduces unnecessary water loss through the epidermis.",
        "Shoots", 
        30, 
        70, 
        1.5, 
        (plant) => { 
            plant.transpirationRate *= 0.7;
            plant.water += 70;
        }, 
        100, 
        4
    ),
    new Upgrade(
        100, 
        100,
        "root_hair_length", 
        "Root Hair Length", 
        "Lengthens root hairs to increase the surface area in contact with the soil, which improves the rate of water absorption.",
        "Roots", 
        50, 
        50, 
        1.6, 
        (plant) => { 
            plant.waterRate *= 1.5;
            plant.mineralRate *= 1.2;
        }, 
        100, 
        1
    ),
    new Upgrade(
        100, 
        200,
        "root_branching", 
        "Root Branching", 
        "Encourages the development of additional root branches from the main root, increasing the overall surface area for water and nutrient absorption.",
        "Roots", 
        50, 
        50, 
        1.6, 
        (plant) => { 
            plant.waterRate *= 1.5;
            plant.mineralRate *= 1.2;
        }, 
        100, 
        2
    ),
    new Upgrade(
        100, 
        300,
        "fungal_symbiosis", 
        "Fungal Symbiosis", 
        "Forms symbiotic relationships with soil fungi to enhance nutrient uptake and improve plant health in exchange for glucose, also known as mycorrhizal association.",
        "Roots", 
        10, 
        90, 
        1.75, 
        (plant) => { 
            plant.mineralRate *= 1.5;
        }, 
        100, 
        5
    ),
    new Upgrade(
        100, 
        400,
        "root_hair_density", 
        "Root Hair Density", 
        "Increases the density of root hairs, expanding the surface area for water and nutrient absorption from the soil.",
        "Roots", 
        70, 
        30, 
        1.4, 
        (plant) => { 
            plant.waterRate *= 1.4;
        },
        100, 
        3
    ),
    new Upgrade(
        100, 
        500,
        "root_tissue_specialisation", 
        "Root Tissue Specialisation", 
        "Specialises root tissues for improved water and nutrient transport, enhancing the plant's ability to absorb, distribute and store resources.",
        "Roots", 
        60, 
        40, 
        1.2, 
        (plant) => { 
            plant.waterRate *= 1.2;
        }, 
        100, 
        4
    ),
    new Upgrade(
        100, 
        600,
        "phloem_efficiency", 
        "Phloem Efficiency", 
        "Improves the efficiency of phloem transport, enhancing the distribution of sugars and other organic compounds throughout the plant.",
        "Shoots", 
        10, 
        90, 
        1.3, 
        (plant) => { 
            plant.glucoseRate *= 1.3;
        }, 
        100, 
        10
    ),
    new Upgrade(
        100, 
        600,
        "xylem_efficiency", 
        "Xylem Efficiency", 
        "Improves the efficiency of xylem transport, enhancing the distribution of water and minerals throughout the plant.",
        "Roots", 
        90, 
        10, 
        1.3, 
        (plant) => { 
            plant.waterRate *= 1.2;
            plant.mineralRate *= 1.1;
            plant.transpirationRate *= 0.9;
        }, 
        100, 
        10
    ),
    new Upgrade(
        100, 
        600,
        "immune_response", 
        "Immune Response", 
        "Enhances the plant's immune system, improving its ability to defend against pathogens and pests.",
        "Shoots", 
        100, 
        100, 
        1.5, 
        (plant) => { 
            plant.health += 10;
        }, 
        null, // No maximum level for this upgrade
        15
    ),

    new Upgrade(
        100, 
        100,
        "cheat", 
        "temp cheat", 
        "This is a cheat for testing purposes.",
        "Home", 
        1, 
        1, 
        1, 
        (plant) => { 
            plant.health += 10;
        }, 
        null, // No maximum level for this upgrade
        0
    ),
]