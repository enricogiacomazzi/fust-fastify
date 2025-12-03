import S from 'fluent-json-schema';


const schema = {
    params: S.object().prop('id', S.string()),
    response: {
        200: S.object().prop('message', S.string())
    }
}

export default async function(app, opts) {
    app.delete('/:id', {schema}, async (req, res) => {
        const todos = app.mongo.db.collection('todos');
        const {deletedCount} = await todos.deleteOne(
            { _id: new app.mongo.ObjectId(req.params.id) }  // restituisce il documento aggiornato
        );

        if(deletedCount === 1) {
            return {message: 'deleted'}
        }


        res.code(404);
        return {error: 'not found'};
    });
}