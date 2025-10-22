Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'名称', width:176, sortable:true}, field:{name:'test__test_name',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'test__test_id',type:'string'}},
	{col:{header:'数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'test__test_num',type:'float'}},
	{col:{header:'数量2', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'test__test_num2',type:'float'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'test'
	};
	
	
	config.param.queryurl = Jxstar.path + '/fileAction.do?eventcode=query_test&funid=test';
config.initpage = function(gridNode){
    var grid = gridNode.page;
    var event = gridNode.event;
    //表格编辑后事件
    grid.on('rowdblclick', function(e) {
        config.param.queryurl = Jxstar.path + '/fileAction.do?eventcode=query_test&funid=test&user_id=administrator&nousercheck=1&aaa=';
        //grid.getStore().reload();
        Jxstar.loadData(grid,{where_sql:'',where_value:'',where_type:'',is_query:'0',query_type:'0',has_page:'1',aaa:'222'});
    });
};

config.eventcfg = {
    reload: function () {
        var self = this;
		Jxstar.loadData(self.grid,{where_sql:'',where_value:'',where_type:'',is_query:'0',query_type:'0',has_page:'1',aaa:'222'});
    }
}
		
	return new Jxstar.GridNode(config);
}