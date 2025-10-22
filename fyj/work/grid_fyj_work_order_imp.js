Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'单据日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_work_order_imp__fyj_edit_date',type:'date'}},
	{col:{header:'货品编码', width:100, sortable:true}, field:{name:'fyj_work_order_imp__fyj_product_code',type:'string'}},
	{col:{header:'生产数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order_imp__fyj_work_num',type:'float'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000}, field:{name:'fyj_work_order_imp__fyj_imp_id',type:'string'}},
	{col:{header:'部门编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order_imp__fyj_product_deptcode',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_work_order_imp'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}