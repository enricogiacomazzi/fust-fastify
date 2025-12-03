import S from 'fluent-json-schema';


const schema = {
    response: {
        200: S.array().items(S.object()
        .prop('id', S.string())
        .prop('text', S.string())
        .prop('done', S.boolean())
    )}
}

export default async function(app, opts) {

    app.get('/', {schema}, async (req, res) => {
        const todos = app.mongo.db.collection('todos');
        return await todos.find({}).map(x => ({id: x._id.toString(), ...x})).toArray();
    });
}