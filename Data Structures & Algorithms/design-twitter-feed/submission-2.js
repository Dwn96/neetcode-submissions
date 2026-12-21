class Twitter {
    constructor() {
        this.tweets = new Map()
        this.follows = new Map()
        this.time = 0
    }

    /**
     * @param {number} userId
     * @param {number} tweetId
     * @return {void}
     */
    postTweet(userId, tweetId) {
        if(!this.tweets.has(userId)) {
            this.tweets.set(userId, [])
        }
        this.tweets.get(userId).push({
            tweetId,
            time: this.time++
        })
    }

    /**
     * @param {number} userId
     * @return {number[]}
     */
    getNewsFeed(userId) {
        const pq = new MaxPriorityQueue(
            item => item.tweet.time
        )
        const followees = this.follows.get(userId) || new Set()

        const users = new Set(followees)
        users.add(userId)

        for(const id of users) {
            const tweets = this.tweets.get(id) || []
            if(tweets.length) {
                const index = tweets.length - 1
                pq.enqueue({
                    tweet: tweets[index],
                    userId: id,
                    index 
                })

            }
        }

        const feed = []
        while(!pq.isEmpty() && feed.length < 10) {
            const { tweet, userId, index } = pq.dequeue()
            feed.push(tweet.tweetId)
            if(index > 0) {
                const tweets = this.tweets.get(userId)
                pq.enqueue({
                    tweet: tweets[index-1],
                    userId,
                    index: index - 1
                })
            }
        }
        return feed
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    follow(followerId, followeeId) {
        if(!this.follows.has(followerId)) {
            this.follows.set(followerId, new Set())
        }
        this.follows.get(followerId).add(followeeId)
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    unfollow(followerId, followeeId) {
        if(followerId === followeeId) return

        this.follows.get(followerId)?.delete(followeeId)

    }
}
