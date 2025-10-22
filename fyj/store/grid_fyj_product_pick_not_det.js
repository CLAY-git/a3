Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'货品编码', width:152, sortable:true}, field:{name:'fyj_product_pick_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:219, sortable:true}, field:{name:'fyj_product_pick_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:126, sortable:true}, field:{name:'fyj_product_pick_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:137, sortable:true}, field:{name:'fyj_product_pick_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:100, sortable:true}, field:{name:'fyj_product_pick_det__fyj_unit',type:'string'}},
	{col:{header:'单价', width:119, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pick_det__fyj_price',type:'float'}},
	{col:{header:'拣货数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pick_det__fyj_pick_num',type:'float'}},
	{col:{header:'生产日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pick_det__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pick_det__fyj_invalid_date',type:'date'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_det__fyj_location_code',type:'string'}},
	{col:{header:'库位名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_det__fyj_location_name',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_det__fyj_use_shelf',type:'string'}},
	{col:{header:'批号', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_det__fyj_batch_code',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_product_pick_det__fyj_shelf_life',type:'int'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_det__fyj_use_batch',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_det__fyj_use_sn',type:'string'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_det__fyj_shelf_unit',type:'string'}},
	{col:{header:'已拣数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pick_det__fyj_yet_num',type:'float'}},
	{col:{header:'未拣数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pick_det__fyj_not_num',type:'float'}},
	{col:{header:'分配状态', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_det__fyj_assign_state',type:'string'}},
	{col:{header:'备注', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_det__fyj_det_memo',type:'string'}},
	{col:{header:'拣货状态', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_det__fyj_pick_state',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_det__fyj_det_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_det__fyj_product_id',type:'string'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_det__fyj_location_id',type:'string'}},
	{col:{header:'拣货单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_det__fyj_pick_id',type:'string'}},
	{col:{header:'金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pick_det__fyj_money',type:'float'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_product_pick_not_det'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}