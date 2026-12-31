const { ObjectId } = require('mongodb');

module.exports = function (req, res, next)
{
    if (!ObjectId.isValid(req.body.id))
    {
        res.status(400).send(false);
    }
    else
    {
        next();
    }
};
