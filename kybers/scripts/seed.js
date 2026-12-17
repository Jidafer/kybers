const { sequelize, Team, Player } = require('../models');

async function seed() {
  try {
    await sequelize.sync({ force: true });

    const teams = await Team.bulkCreate([
      { name: 'NAVI', game: 'Counter-Strike 2', region: 'Europe' },
      { name: 'Team Spirit', game: 'Dota 2', region: 'Europe' },
      { name: 'G2 Esports', game: 'League of Legends', region: 'Europe' },
      { name: 'Cloud9', game: 'Counter-Strike 2', region: 'North America' },
      { name: 'Огурчики', game: 'Counter-Strike 2', region: 'Russia' },
    ]);

    await Player.bulkCreate([
      // NAVI — Counter-Strike 2
      { name: 'Aleksi Virolainen', nickname: 'Aleksib', role: 'IGL / Captain', country: 'Финляндия', teamId: teams[0].id },
      { name: 'Valerii Vakhovskyi', nickname: 'b1t', role: 'Anchor', country: 'Украина', teamId: teams[0].id },
      { name: 'Mihai Ivan', nickname: 'iM', role: 'Rifler', country: 'Румыния', teamId: teams[0].id },
      { name: 'Ihor Zhdanov', nickname: 'w0nderful', role: 'AWPer', country: 'Украина', teamId: teams[0].id },
      { name: 'Drin Shaqiri', nickname: 'makazze', role: 'Entry Fragger', country: 'Косово', teamId: teams[0].id },

      // Team Spirit — Dota 2
      { name: 'Illya Mulyarchuk', nickname: 'Yatoro', role: 'Carry / Captain', country: 'Украина', teamId: teams[1].id },
      { name: 'Denis Sigitov', nickname: 'Larl', role: 'Mid', country: 'Россия', teamId: teams[1].id },
      { name: 'Bohdan Batiuk', nickname: 'Batyuk', role: 'Offlane', country: 'Украина', teamId: teams[1].id },
      { name: 'Alexey Kosmynin', nickname: 'not me', role: 'Support', country: 'Россия', teamId: teams[1].id },
      { name: 'Alexandr Filin', nickname: 'rue', role: 'Hard Support', country: 'Россия', teamId: teams[1].id },

      // G2 Esports — League of Legends
      { name: 'Sergen Çelik', nickname: 'BrokenBlade', role: 'Top', country: 'Германия / Турция', teamId: teams[2].id },
      { name: 'Théo Borile', nickname: 'SkewMond', role: 'Jungle', country: 'Франция', teamId: teams[2].id },
      { name: 'Rasmus Winther', nickname: 'Caps', role: 'Mid / Captain', country: 'Дания', teamId: teams[2].id },
      { name: 'Steven Liv', nickname: 'Hans Sama', role: 'ADC', country: 'Франция', teamId: teams[2].id },
      { name: 'Labros Papoutsakis', nickname: 'Labrov', role: 'Support', country: 'Греция', teamId: teams[2].id },

      // Cloud9 — исторический состав 2024 года
      { name: 'Kirill Mikhaylov', nickname: 'Boombl4', role: 'IGL / Captain', country: 'Россия', teamId: teams[3].id },
      { name: 'Sergey Rykhtorov', nickname: 'Ax1Le', role: 'Rifler', country: 'Россия', teamId: teams[3].id },
      { name: 'Nikita Martynenko', nickname: 'HeavyGod', role: 'Rifler', country: 'Израиль', teamId: teams[3].id },
      { name: 'Kaisar Faiznurov', nickname: 'ICY', role: 'AWPer', country: 'Казахстан', teamId: teams[3].id },
      { name: 'Timofey Yakushin', nickname: 'interz', role: 'Support', country: 'Россия', teamId: teams[3].id },

      // Огурчики — наш оригинальный состав
      { name: 'Ярослав Денисов', nickname: 'yaD', role: 'Captain', country: 'Не указана', teamId: teams[4].id },
      { name: 'Артём Землянов', nickname: 'Temchik67', role: 'Player', country: 'Не указана', teamId: teams[4].id },
      { name: 'Кирилл Сакаев', nickname: 'GiftGifts', role: 'Player', country: 'Не указана', teamId: teams[4].id },
      { name: 'Семен Бакин', nickname: 'oasoe', role: 'Player', country: 'Не указана', teamId: teams[4].id },
      { name: 'Владислав Денисов', nickname: 'lonelystar13', role: 'Player', country: 'Не указана', teamId: teams[4].id },
    ]);

    console.log('База данных успешно заполнена!');
    console.log(`Команд: ${await Team.count()}`);
    console.log(`Игроков: ${await Player.count()}`);

    const result = await Team.findAll({
      include: [{ model: Player, as: 'players' }],
      order: [['id', 'ASC']],
    });

    for (const team of result) {
      console.log(`\n${team.name}:`);
      team.players.forEach(player => {
        console.log(`${player.nickname} — ${player.name} (${player.role})`);
      });
    }
  } catch (error) {
    console.error('Ошибка заполнения базы:', error);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

seed();
