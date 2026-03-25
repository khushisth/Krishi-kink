const mysql = require('mysql2/promise');

async function updateTeamNepali() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'krishi_link',
        charset: 'utf8mb4'
    });

    try {
        // Update Khushi Shrestha
        await connection.execute(
            `UPDATE team_members SET 
                name_ne = ?, role_ne = ?, bio_ne = ? 
            WHERE id = 5`,
            ['खुशी श्रेष्ठ', 'सीईओ र सह-संस्थापक', 'खुशी दिगो खाद्य प्रणाली सिर्जना गर्न उत्साहित छिन्।']
        );

        // Update Nirjara Chaudhary
        await connection.execute(
            `UPDATE team_members SET 
                name_ne = ?, role_ne = ?, bio_ne = ? 
            WHERE id = 6`,
            ['निर्जरा चौधरी', 'सञ्चालन प्रमुख', 'निर्जराले हाम्रो आपूर्ति श्रृंखलामा सहज सञ्चालन सुनिश्चित गर्छिन्।']
        );

        // Update Abhi Bikram Basnet
        await connection.execute(
            `UPDATE team_members SET 
                name_ne = ?, role_ne = ?, bio_ne = ? 
            WHERE id = 7`,
            ['अभि बिक्रम बस्नेत', 'सामुदायिक सम्बन्ध', 'अभिले कृषि समुदायहरूसँग सम्बन्ध निर्माण गर्छन्।']
        );

        // Update Rosham Babu Lamichhane
        await connection.execute(
            `UPDATE team_members SET 
                name_ne = ?, role_ne = ?, bio_ne = ? 
            WHERE id = 8`,
            ['रोशम बाबु लामिछाने', 'किसान सम्पर्क', 'रोशमले उचित मूल्य निर्धारण र दिगो अभ्यासहरूको वकालत गर्छन्।']
        );

        console.log('Successfully updated all team members with Nepali translations!');
        
        // Verify
        const [rows] = await connection.execute('SELECT id, name, name_ne, role, role_ne FROM team_members');
        console.log('Updated data:');
        rows.forEach(row => {
            console.log(`${row.id}: ${row.name} -> ${row.name_ne} | ${row.role} -> ${row.role_ne}`);
        });

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await connection.end();
    }
}

updateTeamNepali();
