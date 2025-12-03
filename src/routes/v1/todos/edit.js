import S from 'fluent-json-schema';


const schema = {
    params: S.object().prop('id', S.string()),
    body: S.object()
        .additionalProperties(false)
        .prop('text', S.string())
        .prop('done', S.boolean()),
    response: {
        200: S.object()
        .prop('id', S.string())
        .prop('text', S.string())
        .prop('done', S.boolean())
    }
}

export default async function(app, opts) {
    app.put('/:id', {schema}, async (req, res) => {
        const todos = app.mongo.db.collection('todos');
        const edited = await todos.findOneAndUpdate(
            { _id: new app.mongo.ObjectId(req.params.id) },
            { $set: req.body },
            { returnDocument: "after" }   // restituisce il documento aggiornato
        );

        return {id: edited._id.toString(), ...edited};
    });
}