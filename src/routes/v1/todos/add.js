import S from 'fluent-json-schema';


const schema = {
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
    app.post('/', {schema}, async (req, res) => {
        const todos = app.mongo.db.collection('todos');
        const {insertedId} = await todos.insertOne(req.body);
        const added = await todos.findOne({_id: insertedId});
        return {id: added._id.toString(), ...added};
    });
}