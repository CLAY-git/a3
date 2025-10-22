config.eventcfg = {
    add_plan:function(){
        var self = this;	
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records)) return;
        var endcall = function(data) {
            window.planData=data;
            //加载数据
            var hdcall = function(grid) {
                //设置外键值与目标功能ID
                grid.destGrid = self.grid;
                //删除GRID的自定义参数
                grid.on('beforedestroy', function(gp){
                    gp.destSrcdetId = null;		delete gp.destSrcdetId;
                    gp.destSrcId = null;		delete gp.destSrcId;
                    gp.destGrid = null;			delete gp.destGrid;
                    gp = null;
                    return true;
                });	
                //显示数据
                JxUtil.delay(500, function(){
                    grid.fkValue = data.fyj_plan_id;
                    //Jxstar.loadData(grid, {where_sql:where_sql, where_value:where_value, where_type:where_type});
                });
            
            };
            //打开&显示序列号
            var define = Jxstar.findNode('fyj_add_plan');
            Jxstar.showData({
                filename: define.gridpage, //define.layout
                title: define.nodetitle,
                pagetype: 'editgrid',
                nodedefine: define,
                callback: hdcall
            });
            window.grid = self.grid;
		};
        //发送请求
        var params = 'funid=fyj_need_plan_list&eventcode=add_plan';
        for (var i = 0; i < records.length; i++) { 
            params += '&keyid='+records[i].get('fyj_need_plan_list__fyj_list_id'); 
        }
        Request.postRequest(params, endcall);
    }
 }

var storeNumrenderTask = function(val, metaData, record) {
     var fyj_order_id = record.get('fyj_need_plan_list__fyj_order_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOrder( \'3\',\''+fyj_order_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_need_plan_list__fyj_order_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}