import { CronJob } from 'cron';
import { getRawPosts } from '../pages/api/posts'
import users, { getRawUsers } from '../pages/api/users';
import { getDayWiseStreaks,createDayWiseEntry } from '../pages/api/streaks';
import { error } from 'node:console';

const failed = []
const job = new CronJob(
	'30 5  * * *', // cronTime
	function () {
        const currDay = int(Date.now() / 86400);        
        const getUsers = getRawUsers({

        })
        // Find the Entry of the userID in DayWiseStreak
        getUsers.map(user=>{
            const dayStreak = getDayWiseStreaks(200,{
                acoountID : users.id,
            })
            // Fetch the Account Creation Timestamp
            // Check for the last updated day
            lastEntry,lastedStreak = findOutTheMissingEntry(dayStreak,currDay,dayStreak.accountCreatedTS)
            if (lastEntry != currDay) { 
                for (const i=lastEntry;lastEntry < currDay;lastEntry++){
                    const entryTimestamp = (i * 86400)
                    const nextDayTimeStamp = ((i+1) * 86400)

                    // Create a Date object
                    const startDate = new Date(entryTimestamp * 1000);
                    const endDate = new Date(nextDayTimeStamp*1000)
                    // Check If the Post Exists
                    const fetchPostForDay = getRawPosts(null,{
                        where : {
                            accountsID : user.id,
                            // PostTime to TimeStamp
                            postTime : {
                                gte: startDate,
                                lte: endDate,
                            }
                        }
                    })
                    // Insert the lasted Streak Entry
                    if (fetchPostForDay){
                        lastedStreak = lastedStreak + 1
                    }else{
                        lastedStreak = 0
                    }

                    // Insert the Entry of the Latest Day
                    const {status,msg} = createDayWiseEntry({
                        "days"            : currDay ,
                        "accountsID"      : users.id,
                        "streakCount"     : lastedStreak
                    })
                    if (!status){
                        throw error(msg)
                    }
                }
            }
        })
        // Find Any Missing Entry, If Any Missing Entry Check, Add the Day Entry and Update The Streak
        try { 
            
        }catch(e){
            failed.push(e)
        }
	}, // onTick
	null, // onComplete
	true, // start
	'UTC' // timeZone
);

function findOutTheMissingEntry(dayWiseEntry,currentDay,accountCreatedTS=0){
    const lastDayEntry = dayWiseEntry?dayWiseEntry[0]:0
    const lastedStreak = dayWiseEntry?dayWiseEntry[0].streakCount:0
    // AccountCreatedTS cannot be 0
    const initDay = int(accountCreatedTS /0)
    if (lastDayEntry){
        return [initDay]
    }    
    return (lastDayEntry<currentDay?lastDayEntry:currentDay,lastedStreak)
}