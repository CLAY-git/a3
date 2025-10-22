Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'经手人', width:100, sortable:true}, field:{name:'fyj_product_split__fyj_sales_user',type:'string'}},
	{col:{header:'单号', width:120, sortable:true}, field:{name:'fyj_product_split__fyj_split_code',type:'string'}},
	{col:{header:'父件仓库', width:100, sortable:true}, field:{name:'fyj_product_split__fyj_father_house_name',type:'string'}},
	{col:{header:'父件货品编码', width:100, sortable:true}, field:{name:'fyj_product_split_f_det__fyj_product_code',type:'string'}},
	{col:{header:'父件货品名称', width:100, sortable:true}, field:{name:'fyj_product_split_f_det__fyj_product_name',type:'string'}},
	{col:{header:'型号规格', width:100, sortable:true}, field:{name:'fyj_product_split_f_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_product_split_f_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:100, sortable:true}, field:{name:'fyj_product_split_f_det__fyj_unit',type:'string'}},
	{col:{header:'数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_split_f_det__fyj_out_num',type:'float'}},
	{col:{header:'库位名称', width:100, sortable:true}, field:{name:'fyj_product_split_f_det__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:100, sortable:true}, field:{name:'fyj_product_split_f_det__fyj_batch_code',type:'string'}},
	{col:{header:'子件仓库', width:100, sortable:true}, field:{name:'fyj_product_split__fyj_child_house_name',type:'string'}},
	{col:{header:'子件货品编码', width:100, sortable:true}, field:{name:'fyj_product_split_s_det__fyj_product_code',type:'string'}},
	{col:{header:'子件货品名称', width:100, sortable:true}, field:{name:'fyj_product_split_s_det__fyj_product_name',type:'string'}},
	{col:{header:'型号规格', width:100, sortable:true}, field:{name:'fyj_product_split_s_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_product_split_s_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:100, sortable:true}, field:{name:'fyj_product_split_s_det__fyj_unit',type:'string'}},
	{col:{header:'数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_split_s_det__fyj_in_num',type:'float'}},
	{col:{header:'库位名称', width:100, sortable:true}, field:{name:'fyj_product_split_s_det__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:100, sortable:true}, field:{name:'fyj_product_split_s_det__fyj_batch_code',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_product_split__fyj_edit_user',type:'string'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'fyj_product_split__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_split__fyj_edit_date',type:'date'}},
	{col:{header:'f组装拆卸单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_split_f_det__fyj_split_id',type:'string'}},
	{col:{header:'s组装拆卸单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_split_s_det__fyj_split_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'query_fyj_product_split_s_det'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}