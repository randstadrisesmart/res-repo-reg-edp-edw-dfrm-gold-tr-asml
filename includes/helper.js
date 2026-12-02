function get_env(){
    const lowerproject = `${dataform.projectConfig.defaultDatabase}`.toLowerCase();
    let env = '';
    if (lowerproject.includes("dev")) {
    env = "dev";
    } else {
    env = "prd";
    }
    return env
}

module.exports = {
    get_env
}