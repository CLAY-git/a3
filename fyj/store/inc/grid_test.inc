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
