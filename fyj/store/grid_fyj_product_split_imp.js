Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'单号', width:100, sortable:true}, field:{name:'fyj_product_split_imp__fyj_split_code',type:'string'}},
	{col:{header:'单据日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_split_imp__fyj_edit_date',type:'date'}},
	{col:{header:'业务员工号', width:100, sortable:true}, field:{name:'fyj_product_split_imp__fyj_sales_usercode',type:'string'}},
	{col:{header:'父件仓库编号', width:100, sortable:true}, field:{name:'fyj_product_split_imp__fyj_father_house_code',type:'string'}},
	{col:{header:'子件仓库编号', width:100, sortable:true}, field:{name:'fyj_product_split_imp__fyj_child_house_code',type:'string'}},
	{col:{header:'明细类型', width:100, sortable:true}, field:{name:'fyj_product_split_imp__fyj_det_type',type:'string'}},
	{col:{header:'货品编码', width:100, sortable:true}, field:{name:'fyj_product_split_imp__fyj_product_code',type:'string'}},
	{col:{header:'单位', width:100, sortable:true}, field:{name:'fyj_product_split_imp__fyj_unit',type:'string'}},
	{col:{header:'数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_split_imp__fyj_split_num',type:'float'}},
	{col:{header:'库位编码', width:100, sortable:true}, field:{name:'fyj_product_split_imp__fyj_location_code',type:'string'}},
	{col:{header:'批号', width:100, sortable:true}, field:{name:'fyj_product_split_imp__fyj_batch_code',type:'string'}},
	{col:{header:'生产日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_split_imp__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_split_imp__fyj_invalid_date',type:'date'}},
	{col:{header:'备注', width:100, sortable:true}, field:{name:'fyj_product_split_imp__fyj_det_memo',type:'string'}},
	{col:{header:'单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_split_imp__fyj_price',type:'float'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000}, field:{name:'fyj_product_split_imp__fyj_imp_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_product_split_imp'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}