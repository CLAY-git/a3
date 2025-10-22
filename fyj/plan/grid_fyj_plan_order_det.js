Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'订单号', width:140, sortable:true}, field:{name:'fyj_plan_order_det__fyj_order_code',type:'string'}},
	{col:{header:'客户名称', width:175, sortable:true}, field:{name:'fyj_plan_order_det__fyj_customer_name',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_plan_order_det__fyj_customer_code',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'fyj_plan_order_det__fyj_sales_user',type:'string'}},
	{col:{header:'预计交货日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_plan_order_det__fyj_delivery_date',type:'date'}},
	{col:{header:'客户订单号', width:136, sortable:true}, field:{name:'fyj_plan_order_det__fyj_customer_order',type:'string'}},
	{col:{header:'货品编码', width:149, sortable:true}, field:{name:'fyj_plan_order_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:146, sortable:true}, field:{name:'fyj_plan_order_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:145, sortable:true}, field:{name:'fyj_plan_order_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:139, sortable:true}, field:{name:'fyj_plan_order_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:49, sortable:true}, field:{name:'fyj_plan_order_det__fyj_unit',type:'string'}},
	{col:{header:'销售数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_plan_order_det__fyj_order_num',type:'float'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_plan_order_det__fyj_sales_userid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_plan_order_det__fyj_det_id',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_plan_order_det__fyj_order_det_id',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_plan_order_det__fyj_customer_id',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_plan_order_det__fyj_src_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_plan_order_det__fyj_product_id',type:'string'}},
	{col:{header:'计划id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_plan_order_det__fyj_plan_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_plan_order_det__fyj_order_id',type:'string'}},
	{col:{header:'库存数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_plan_order_det__fyj_num_store',type:'float'}},
	{col:{header:'库存单位', width:100, sortable:true}, field:{name:'fyj_plan_order_det__fyj_store_unit',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_plan_order_det'
	};
	
	
	var storeNumrenderTask = function(val, metaData, record) {
     var fyj_order_id = record.get('fyj_plan_order_det__fyj_order_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOrder( \'3\',\''+fyj_order_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_plan_order_det__fyj_order_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}
		
	return new Jxstar.GridNode(config);
}