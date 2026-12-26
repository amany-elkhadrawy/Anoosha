const filterFields = (fields,excludedData =[])  => {
    const excludedDataForAllIntity=["isDeleted","__v"]
    const blackList = [
        ...excludedDataForAllIntity,
        ...excludedData
    ]
    if(!fields) return ""
    return fields.split(",").filter(f=>!blackList.includes(f)).join(" ")
}


module.exports=filterFields