import S from 'fluent-json-schema';


const schema = {
    params: S.object().prop('id', S.string()),
    response: {
        200: S.object()
        .prop('id', S.string())
        .prop('text', S.string())
        .prop('done', S.boolean())
    }
}

export default async function(app, opts) {

    app.get('/:id', {schema}, async (req, res) => {
        const todos = app.mongo.db.collection('todos');
        const id = new app.mongo.ObjectId(req.params.id);
        const todo = await todos.findOne({_id: id});

        if(!todo) {
            res.code(404);
            return {error: 'not found'};
        }

        return {id: todo._id.toString(), ...todo};
    });
}