Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'申请单号', width:150, sortable:true}, field:{name:'fyj_work_pick_apply__fyj_apply_code',type:'string'}},
	{col:{header:'生产单号', width:169, sortable:true}, field:{name:'fyj_work_pick_apply__fyj_work_code',type:'string'}},
	{col:{header:'货品编码', width:133, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:137, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:49, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_unit',type:'string'}},
	{col:{header:'未领料数', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_pick_apply_det__fyj_not_num',type:'float'}},
	{col:{header:'仓库可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_house_use_store__fyj_use_num',type:'float'}},
	{col:{header:'经手人', width:100, sortable:true}, field:{name:'fyj_work_pick_apply__fyj_sales_user',type:'string'}},
	{col:{header:'备注', width:212, sortable:true}, field:{name:'fyj_work_pick_apply_det__fyj_memo',type:'string'}},
	{col:{header:'申请单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply__fyj_apply_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply_det__fyj_det_id',type:'string'}},
	{col:{header:'生产单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply__fyj_work_id',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_use_batch',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_product__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_shelf_unit',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_use_sn',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply_det__fyj_product_id',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply_det__fyj_src_id',type:'string'}},
	{col:{header:'已领料数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_pick_apply_det__fyj_yet_num',type:'float'}},
	{col:{header:'采购单价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product__fyj_pur_price',type:'float'}},
	{col:{header:'库存单价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_house_use_store__fyj_price',type:'float'}},
	{col:{header:'出库单价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product__fyj_out_price',type:'float'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_sel_work_pick_apply'
	};
	
	
	config.initpage = function(gridNode){
    var grid = gridNode.page;
    var event = gridNode.event;


    event.on('afterimport', function(e, retData){
        var self = this;
        if (Ext.isEmpty(retData)||Ext.isEmpty(retData.data) || retData.data.length == 0) return;
        var newkeyid = '';
        var data = retData.data;
        for (var i = 0, n = data.length; i < n; i++) {
            newkeyid += data[i].newKeyId + ';';
        }
        var params = '';
        if(retData.destFunId == 'fyj_work_replenish_det'){
            params = 'funid=fyj_work_replenish_det&newkeyid='+ newkeyid +'&pagetype=grid&eventcode=upPrice2';
            var hdcall = function(data){
            	retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
    });
    };
		
	return new Jxstar.GridNode(config);
}