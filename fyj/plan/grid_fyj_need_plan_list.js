Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'订单号', width:153, sortable:true}, field:{name:'fyj_need_plan_list__fyj_order_code',type:'string'}},
	{col:{header:'客户名称', width:164, sortable:true}, field:{name:'fyj_need_plan_list__fyj_customer_name',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_need_plan_list__fyj_customer_code',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'fyj_need_plan_list__fyj_sales_user',type:'string'}},
	{col:{header:'预计交货日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_need_plan_list__fyj_delivery_date',type:'date'}},
	{col:{header:'客户订单号', width:139, sortable:true}, field:{name:'fyj_need_plan_list__fyj_customer_order',type:'string'}},
	{col:{header:'货品编码', width:145, sortable:true}, field:{name:'fyj_need_plan_list__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:167, sortable:true}, field:{name:'fyj_need_plan_list__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_need_plan_list__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_need_plan_list__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:36, sortable:true}, field:{name:'fyj_need_plan_list__fyj_unit',type:'string'}},
	{col:{header:'销售数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_need_plan_list__fyj_order_num',type:'float'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_need_plan_list__fyj_customer_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_need_plan_list__fyj_list_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_need_plan_list__fyj_order_id',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_need_plan_list__fyj_sales_userid',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_need_plan_list__fyj_product_id',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_need_plan_list__fyj_order_det_id',type:'string'}},
	{col:{header:'计划状态', width:100, sortable:true, hidden:true}, field:{name:'fyj_need_plan_list__fyj_plan_state',type:'string'}},
	{col:{header:'库存数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_need_plan_list__fyj_num_store',type:'float'}},
	{col:{header:'库存单位', width:100, sortable:true}, field:{name:'fyj_need_plan_list__fyj_store_unit',type:'string'}},
	{col:{header:'库存可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_total_use_store__fyj_out_use_num',type:'float'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_need_plan_list'
	};
	
	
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
		
	return new Jxstar.GridNode(config);
}