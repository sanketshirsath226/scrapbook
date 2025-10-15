import prisma from '../../lib/prisma'

export const getDayWiseStreaks = async (max = null, params = {}) => {
  try {
    const opts = {
    orderBy: {
      days: 'desc'
    },
    ...params,
    where: {
      NOT: {
        accountsID: null
      },
      ...params?.where
    }
    }
    
    const dayWiseStreak = await prisma.dayWiseStreaks.findMany(opts)
    
    return dayWiseStreak
  }catch(err) { 
    console.log(err)
  }
}

export const getUserStreaks = async () => {
  try {
    const streaks = await prisma.accounts.findMany({
      where: {
        maxStreaks: {
          gt: 0
        }
      },
      select: {
        id: true,
        username: true,
        slackID: true,
        avatar: true,
        streakCount: true,
        maxStreaks: true
      }
    })
    // Ensure values are JSON-serializable (no undefined)
    return streaks.map(user => ({
      id: user.id ?? null,
      username: user.username ?? null,
      slackID: user.slackID ?? null,
      avatar: user.avatar ?? null,
      streakCount: user.streakCount ?? 0,
      maxStreaks: user.maxStreaks ?? 0
    }));
  }
  catch (err) {
    throw Error(err)
  }
}


export const createDayWiseEntry = async (params) =>{
  // Add Validation to the inserted day
  try{
    const dayWiseEntry = await prisma.dayWiseStreaks.create({
        params
      })
      //
    return {status:true,msg:dayWiseEntry}
  } catch(e){
    // Return Error Instead of Throwing Error
    return {status:false,msg :e }
  }
}

export default async (req, res) => {
  try {
    const streaks = await getUserStreaks();
    res.json(streaks);
  } catch (err) {
    res.status(404).json([]);
  }
}
