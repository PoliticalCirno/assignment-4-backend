let ServiceModel = require('../models/services');

module.exports.getUser = async function (req, res, next) {
  try {
    let servi= await ServiceModel.findOne({ _id: req.params.id });

    res.json(servi);

  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.create = async function (req, res, next) {
  try {

    let servi = req.body;

    let result = await ServiceModel.create(servi);
    console.log(result);

    res.status(200);
    res.json(
      {
        success: true,
        message: "User created successfully."
      }
    );

  } catch (error) {
    console.log(error);
    next(error);
  }

}

module.exports.getAll = async function (req, res, next) {
  try {
    let list = await ServiceModel.find();

    res.json(list);
  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.update = async function (req, res, next) {
  try {
    let updatedProject = ServiceModel(req.body);
    updatedProject._id = req.params.id;
    let result = await ServiceModel.updateOne({ _id: req.params.id }, updatedProject);
    console.log(result);

    if (result.modifiedCount > 0) {
      res.status(200);
      res.json(
        {
          success: true,
          message: "User updated successfully."
        }
      );
    } else {
      throw new Error('User not updated. Are you sure it exists?')
    }

  } catch (error) {
    console.log(error);
    next(error);
  }
}


module.exports.remove = async function (req, res, next) {
  try {
    let result = await ServiceModel.deleteOne({ _id: req.params.id });
    console.log(result);

    if (result.deletedCount > 0) {
      res.status(200);
      res.json(
        {
          success: true,
          message: "Project deleted successfully."
        }
      );
    } else {
      throw new Error('User not deleted. Bayle\'s dread be showering upon thy tarnished soul.')
    }

  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.removeAll = async function (req, res, next) {
  try {
    let result = await ServiceModel.deleteMany();
    console.log(result);

    if (result.deletedCount > 0) {
      res.status(200);
      res.json(
        {
          success: true,
          message: "User deleted successfully."
        }
      );
    } else {
      throw new Error('User not deleted. Are you sure it exists?')
    }

  } catch (error) {
    console.log(error);
    next(error);
  }
}