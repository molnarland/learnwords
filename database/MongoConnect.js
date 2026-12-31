const mongo = require('mongodb');

class MongoConnect
{
    constructor ()
    {
        this.MongoClient = mongo.MongoClient;
        this.url = 'mongodb://localhost:27017/learnwords';
    }

	/**
	 * @return {Promise<Db, function>}
	 */
	connect ()
	{
		return new Promise(async (resolve) =>
		{
			try
			{
				const client = await this.MongoClient.connect(this.url);

				resolve({
					db: client.db(),
					programCallback: () =>
					{
						client.close();
					}
				});
			}
			catch (e)
			{
				throw e;
			}
		});
	}

    /**
     * @param {string} id
     * @return {*}
     */
    objectId (id)
    {
        return new mongo.ObjectId(id);
    }
}

module.exports = MongoConnect;