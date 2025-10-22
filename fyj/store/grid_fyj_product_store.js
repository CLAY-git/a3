Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'序号', width:71, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_product_store__fyj_seq_no',type:'int'}},
	{col:{header:'货品编码', width:143, sortable:true}, field:{name:'fyj_product_store__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:175, sortable:true}, field:{name:'fyj_product_store__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:117, sortable:true}, field:{name:'fyj_product_store__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_product_store__fyj_product_type',type:'string'}},
	{col:{header:'类别名称', width:100, sortable:true}, field:{name:'fyj_product_store__fyj_type_name',type:'string'}},
	{col:{header:'单位', width:39, sortable:true}, field:{name:'fyj_product_store__fyj_unit',type:'string'}},
	{col:{header:'仓库', width:98, sortable:true}, field:{name:'fyj_product_store__fyj_house_name',type:'string'}},
	{col:{header:'库存数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_store__fyj_store_num',type:'float'}},
	{col:{header:'货品总占用量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_total_store__fyj_total_occupy_num',type:'float'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_store__fyj_store_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_store__fyj_house_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_store__fyj_product_id',type:'string'}},
	{col:{header:'本仓拣货占用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_store__fyj_occupy_num',type:'float'}},
	{col:{header:'可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_store__fyj_use_num',type:'float'}},
	{col:{header:'单价', width:92, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_store__fyj_price',type:'float'}},
	{col:{header:'金额', width:112, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_store__fyj_money',type:'float'}},
	{col:{header:'多单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_is_multiunit',type:'string'}},
	{col:{header:'品牌', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_brand',type:'string'}},
	{col:{header:'类别编号', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_store__fyj_type_code',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_use_batch',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_use_shelf',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_use_sn',type:'string'}},
	{col:{header:'外购', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_is_pur',type:'string'}},
	{col:{header:'自制', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_is_work',type:'string'}},
	{col:{header:'委外', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_is_entrust',type:'string'}},
	{col:{header:'采购单价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product_cfg__fyj_pur_price',type:'float'}},
	{col:{header:'出库单价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product_cfg__fyj_out_price',type:'float'}},
	{col:{header:'类别ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_store__fyj_type_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_product_store'
	};
	
	
	Request.loadJS('/public/data/NodeDefine.js');
var storeNumrenderTask = function(val, metaData, record) {
    if(record){
        var store_id = record.get('fyj_product_store__fyj_store_id');
         var house_name = record.get('fyj_product_store__fyj_house_name');
         var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
         var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showStoreWater( \''+ store_id +'\')">'+ val +'</a>';
         return html;
    }else{
        return val;
    }
     
};



// cols  所有列  cols[i].field.name 列名
for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name.indexOf('_fyj_store_num') > 0 ) {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}
		
	return new Jxstar.GridNode(config);
}