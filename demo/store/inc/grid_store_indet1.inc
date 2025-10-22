var e = encodeURIComponent;
var wsql = e('type_id like ?');
config.param.treeLoadParam = '&where_sql='+wsql+'&where_type=string&where_value=xx'; 
config.initpage = function(gridNode){
	var grid = gridNode.page;
	var fkeyid = grid.fkValue;
    config.param.treeLoadParam = '&where_sql=main_id = ?&where_type=string&where_value='+fkeyid; 
}