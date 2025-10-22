Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'货品编码', width:100, sortable:true}, field:{name:'fyj_pur_back_det__fyj_product_code',type:'string'}},
	{col:{header:'状态', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_back__fyj_auditing',type:'string'}},
	{col:{header:'货品名称', width:100, sortable:true}, field:{name:'fyj_pur_back_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_pur_back_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_pur_back_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:100, sortable:true}, field:{name:'fyj_pur_back_det__fyj_unit',type:'string'}},
	{col:{header:'供应商编码', width:100, sortable:true}, field:{name:'fyj_pur_back__fyj_supplier_code',type:'string'}},
	{col:{header:'退货单号', width:100, sortable:true}, field:{name:'fyj_pur_back__fyj_back_code',type:'string'}},
	{col:{header:'订单号', width:133, sortable:true}, field:{name:'fyj_pur_back_det__fyj_order_code',type:'string'}},
	{col:{header:'供应商名称', width:100, sortable:true}, field:{name:'fyj_pur_back__fyj_supplier_name',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'fyj_pur_back__fyj_house_name',type:'string'}},
	{col:{header:'单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_back_det__fyj_price',type:'float'}},
	{col:{header:'退货数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_back_det__fyj_back_num',type:'float'}},
	{col:{header:'退货金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_back_det__fyj_money',type:'float'}},
	{col:{header:'总金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_back__fyj_total_money',type:'float'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_pur_back__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_pur_back__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'fyj_pur_back__fyj_edit_dept',type:'string'}},
	{col:{header:'是否对账', width:100, sortable:true}, field:{name:'fyj_pur_back_det__fyj_is_account',type:'string'}},
	{col:{header:'备注', width:100, sortable:true}, field:{name:'fyj_pur_back_det__fyj_det_memo',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'fyj_pur_back__fyj_sales_user',type:'string'}},
	{col:{header:'备注', width:100, sortable:true}, field:{name:'fyj_pur_back__fyj_memo',type:'string'}},
	{col:{header:'已付款金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_back__fyj_yet_money',type:'float'}},
	{col:{header:'未付款金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_back__fyj_not_money',type:'float'}},
	{col:{header:'提交日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_pur_back__fyj_audit_date',type:'date'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back__fyj_edit_deptid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back_det__fyj_det_id',type:'string'}},
	{col:{header:'供应商id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back__fyj_supplier_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back_det__fyj_product_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back__fyj_edit_userid',type:'string'}},
	{col:{header:'退货单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back_det__fyj_back_id',type:'string'}},
	{col:{header:'采购订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back_det__fyj_order_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back__fyj_back_id',type:'string'}},
	{col:{header:'采购入库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back_det__fyj_in_id',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back__fyj_sales_userid',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back__fyj_house_id',type:'string'}},
	{col:{header:'采购入库明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back_det__fyj_in_det_id',type:'string'}},
	{col:{header:'采购订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back_det__fyj_order_det_id',type:'string'}},
	{col:{header:'库位名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_back_det__fyj_location_name',type:'string'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_back_det__fyj_location_code',type:'string'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back_det__fyj_location_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_pur_back_det_imp'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}