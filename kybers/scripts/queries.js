const { sequelize, Team, Player } = require('../models');

async function runQueries() {
  try {
    await sequelize.sync();

    // 1. findAll() — получить все команды
    const allTeams = await Team.findAll();
    console.log('\n1. Все команды:');
    console.log(allTeams.map(team => team.name));

    // 2. findByPk() — найти команду по первичному ключу
    const team = await Team.findByPk(1);
    console.log('\n2. Команда с ID 1:');
    console.log(team ? team.name : 'Не найдена');

    // 3. findAll({ where }) — найти игроков по роли
    const awpers = await Player.findAll({
      where: { role: 'Captain' },
    });
    console.log('\n3. Игроки с ролью Captain:');
    console.log(awpers.map(player => player.nickname));

    // 4. findAll({ include }) — команды вместе с игроками
    const teamsWithPlayers = await Team.findAll({
      include: [{ model: Player, as: 'players' }],
    });
    console.log('\n4. Команды и их составы:');
    teamsWithPlayers.forEach(team => {
      console.log(
        team.name,
        '—',
        team.players.map(player => player.nickname).join(', ')
      );
    });

    // 5. create() — проверить создание нового игрока
    const newPlayer = await Player.create({
      name: 'Test Player',
      nickname: 'newcomer',
      role: 'Rifler',
      country: 'Russia',
      teamId: 1,
    });

    console.log('\n5. Создан игрок:', newPlayer.nickname);

    // Удаляем тестовую запись, чтобы сохранять 5 основных игроков
    await newPlayer.destroy();
    console.log('Тестовая запись удалена.');
  } catch (error) {
    console.error('Ошибка выполнения запросов:', error);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

runQueries();
