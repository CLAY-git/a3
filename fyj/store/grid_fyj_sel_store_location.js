Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'库位名称', width:143, sortable:true}, field:{name:'fyj_store_location__fyj_location_name',type:'string'}},
	{col:{header:'批次号', width:129, sortable:true}, field:{name:'fyj_store_location__fyj_batch_code',type:'string'}},
	{col:{header:'库存数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_store_location__fyj_store_num',type:'float'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_store_location__fyj_location_code',type:'string'}},
	{col:{header:'拣货占用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_store_location__fyj_occupy_num',type:'float'}},
	{col:{header:'可用量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_store_location__fyj_use_num',type:'float'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_store_location__fyj_store_location_id',type:'string'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_store_location__fyj_location_id',type:'string'}},
	{col:{header:'生产日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_store_location__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_store_location__fyj_invalid_date',type:'date'}},
	{col:{header:'单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_store_location__fyj_unit',type:'string'}},
	{col:{header:'货品编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_store_location__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_store_location__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true, hidden:true}, field:{name:'fyj_store_location__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true, hidden:true}, field:{name:'fyj_store_location__fyj_product_type',type:'string'}},
	{col:{header:'类别名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_store_location__fyj_type_name',type:'string'}},
	{col:{header:'类别编号', width:100, sortable:true, hidden:true}, field:{name:'fyj_store_location__fyj_type_code',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true, hidden:true}, field:{name:'fyj_store_location__fyj_house_name',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_store_location__fyj_use_batch',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_store_location__fyj_use_shelf',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_store_location__fyj_use_sn',type:'string'}},
	{col:{header:'入库日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_store_location__fyj_in_date',type:'date'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_store_location__fyj_product_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_store_location__fyj_house_id',type:'string'}},
	{col:{header:'库存id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_store_location__fyj_store_id',type:'string'}},
	{col:{header:'类别ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_store_location__fyj_type_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_sel_store_location'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}